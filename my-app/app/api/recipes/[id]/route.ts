import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Recipe from '@/models/Recipe';
import Item from '@/models/Item';

// GET - Obter receita por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;

    if(!id) {
      return NextResponse.json(
        { error: 'ID da receita não fornecido' },
        { status: 400 }
      );
    }

    await connectDB();
    const recipe = await Recipe.findById(id);
    
    if (!recipe) {
      return NextResponse.json(
        { error: 'Receita não encontrada' },
        { status: 404 }
      );
    }

    // Popular resultItem
    let resultItem = null;
    try {
      if (recipe.resultItemId.match(/^[0-9a-fA-F]{24}$/)) {
        resultItem = await Item.findById(recipe.resultItemId);
      } else {
        resultItem = await Item.findOne({ name: recipe.resultItemId });
      }
    } catch (error) {
      // Ignorar erro
    }
    
    const recipeWithItem = {
      ...recipe.toObject(),
      resultItem: resultItem?.toObject() || null,
    };

    return NextResponse.json(recipeWithItem);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar receita' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar receita
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;

    if(!id) {
      return NextResponse.json(
        { error: 'ID da receita não fornecido' },
        { status: 400 }
      );
    }

    await connectDB();
    const body = await request.json();
    
    // Se resultItem foi enviado, converter para resultItemId
    if (body.resultItem) {
      body.resultItemId = body.resultItem._id || body.resultItem.id || body.resultItemId;
      delete body.resultItem;
    }

    // Verificar se o item resultante existe
    if (body.resultItemId) {
      let resultItem = null;
      try {
        if (body.resultItemId.match(/^[0-9a-fA-F]{24}$/)) {
          resultItem = await Item.findById(body.resultItemId);
        } else {
          resultItem = await Item.findOne({ name: body.resultItemId });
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
      
      // Atualizar resultItemId para o _id do item encontrado
      body.resultItemId = resultItem._id.toString();
      
      // Gerar nome automaticamente se não fornecido
      if (!body.name) {
        body.name = `Receita: ${resultItem.name}`;
      }
    }

    const recipe = await Recipe.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    );

    if (!recipe) {
      return NextResponse.json(
        { error: 'Receita não encontrada' },
        { status: 404 }
      );
    }

    // Popular resultItem
    let resultItem = null;
    try {
      if (recipe.resultItemId.match(/^[0-9a-fA-F]{24}$/)) {
        resultItem = await Item.findById(recipe.resultItemId);
      } else {
        resultItem = await Item.findOne({ name: recipe.resultItemId });
      }
    } catch (error) {
      // Ignorar erro
    }
    
    const recipeWithItem = {
      ...recipe.toObject(),
      resultItem: resultItem?.toObject() || null,
    };

    return NextResponse.json(recipeWithItem);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao atualizar receita' },
      { status: 500 }
    );
  }
}

// DELETE - Deletar receita
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const recipe = await Recipe.findByIdAndDelete(params.id);

    if (!recipe) {
      return NextResponse.json(
        { error: 'Receita não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Receita deletada com sucesso' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao deletar receita' },
      { status: 500 }
    );
  }
}

