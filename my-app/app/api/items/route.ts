import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Item from '@/models/Item';

// GET - Listar todos os itens
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    const rarity = searchParams.get('rarity');

    const query: any = {};
    if (type) query.type = type;
    if (rarity) query.rarity = rarity;

    const items = await Item.find(query).sort({ level: 1, name: 1 });
    return NextResponse.json(items);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar itens' },
      { status: 500 }
    );
  }
}

// POST - Criar novo item
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id do body se existir (não será usado)
    delete body.id;
    delete body._id;

    const item = await Item.create(body);
    return NextResponse.json(item, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao criar item' },
      { status: 500 }
    );
  }
}

