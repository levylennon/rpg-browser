import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Profession from '@/models/Profession';

// GET - Obter profissão por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    // Buscar por _id (MongoDB)
    const profession = await Profession.findById(params.id);
    
    if (!profession) {
      return NextResponse.json(
        { error: 'Profissão não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json(profession);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar profissão' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar profissão
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id e _id do body (não podem ser alterados)
    delete body.id;
    delete body._id;
    
    const profession = await Profession.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    );

    if (!profession) {
      return NextResponse.json(
        { error: 'Profissão não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json(profession);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao atualizar profissão' },
      { status: 500 }
    );
  }
}

// DELETE - Deletar profissão
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const profession = await Profession.findByIdAndDelete(params.id);

    if (!profession) {
      return NextResponse.json(
        { error: 'Profissão não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Profissão deletada com sucesso' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao deletar profissão' },
      { status: 500 }
    );
  }
}

