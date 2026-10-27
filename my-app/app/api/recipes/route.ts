import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Recipe from '@/models/Recipe';
import Item from '@/models/Item';

// GET - Listar todas as receitas
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const searchParams = request.nextUrl.searchParams;
    const profession = searchParams.get('profession');

    const query: any = {};
    if (profession) query.profession = profession;

    const recipes = await Recipe.find(query).sort({ profession: 1, professionLevel: 1 });
    
    // Popular resultItem (usando _id se resultItemId for um ObjectId, senão busca por _id como string)
    const recipesWithItems = await Promise.all(
      recipes.map(async (recipe) => {
        let resultItem = null;
        try {
          // Tentar buscar por _id se resultItemId for um ObjectId válido
          if (recipe.resultItemId.match(/^[0-9a-fA-F]{24}$/)) {
            resultItem = await Item.findById(recipe.resultItemId);
          } else {
            // Fallback: buscar por name ou outro campo se necessário
            resultItem = await Item.findOne({ name: recipe.resultItemId });
          }
        } catch (error) {
          // Ignorar erro e continuar sem resultItem
        }
        return {
          ...recipe.toObject(),
          resultItem: resultItem?.toObject() || null,
        };
      })
    );

    return NextResponse.json(recipesWithItems);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar receitas' },
      { status: 500 }
    );
  }
}

// POST - Criar nova receita
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id do body se existir (não será usado)
    delete body.id;
    delete body._id;

    // Verificar se o item resultante existe
    const resultItemId = body.resultItemId || body.resultItem?._id || body.resultItem?.id;
    let resultItem = null;
    if (resultItemId) {
      try {
        // Tentar buscar por _id se for um ObjectId válido
        if (resultItemId.match(/^[0-9a-fA-F]{24}$/)) {
          resultItem = await Item.findById(resultItemId);
        } else {
          // Fallback: buscar por name
          resultItem = await Item.findOne({ name: resultItemId });
        }
      } catch (error) {
        // Ignorar erro
      }
      
      if (!resultItem) {
        return NextResponse.json(
          { error: 'Item resultante não encontrado' },
          { status: 400 }
        );
      }
    }

    // Gerar nome automaticamente se não fornecido
    if (!body.name && resultItem) {
      body.name = `Receita: ${resultItem.name}`;
    }

    const recipeData = {
      ...body,
      resultItemId: resultItem?._id?.toString() || resultItemId,
    };
    delete recipeData.resultItem;

    const recipe = await Recipe.create(recipeData);
    
    // Retornar com resultItem populado
    const recipeWithItem = {
      ...recipe.toObject(),
      resultItem: resultItem?.toObject() || null,
    };

    return NextResponse.json(recipeWithItem, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao criar receita' },
      { status: 500 }
    );
  }
}

