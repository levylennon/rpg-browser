import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Enemy from '@/models/Enemy';

// GET - Listar todos os monstros
export async function GET() {
  try {
    await connectDB();
    const enemies = await Enemy.find({}).sort({ level: 1 });
    return NextResponse.json(enemies);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar monstros' },
      { status: 500 }
    );
  }
}

// POST - Criar novo monstro
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id do body se existir (não será usado)
    delete body.id;
    delete body._id;

    const enemy = await Enemy.create(body);
    return NextResponse.json(enemy, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao criar monstro' },
      { status: 500 }
    );
  }
}

