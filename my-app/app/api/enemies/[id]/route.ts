import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Enemy from '@/models/Enemy';

// GET - Obter monstro por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const enemy = await Enemy.findById(params.id);
    
    if (!enemy) {
      return NextResponse.json(
        { error: 'Monstro não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(enemy);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar monstro' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar monstro
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id e _id do body se existirem
    delete body.id;
    delete body._id;
    
    const enemy = await Enemy.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    );

    if (!enemy) {
      return NextResponse.json(
        { error: 'Monstro não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(enemy);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao atualizar monstro' },
      { status: 500 }
    );
  }
}

// DELETE - Deletar monstro
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const enemy = await Enemy.findByIdAndDelete(params.id);

    if (!enemy) {
      return NextResponse.json(
        { error: 'Monstro não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Monstro deletado com sucesso' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao deletar monstro' },
      { status: 500 }
    );
  }
}

