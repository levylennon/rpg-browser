import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Resource from '@/models/Resource';

// GET - Obter recurso por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const resource = await Resource.findById(params.id);
    
    if (!resource) {
      return NextResponse.json(
        { error: 'Recurso não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(resource);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar recurso' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar recurso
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
    
    const resource = await Resource.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return NextResponse.json(
        { error: 'Recurso não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(resource);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao atualizar recurso' },
      { status: 500 }
    );
  }
}

// DELETE - Deletar recurso
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const resource = await Resource.findByIdAndDelete(params.id);

    if (!resource) {
      return NextResponse.json(
        { error: 'Recurso não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Recurso deletado com sucesso' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao deletar recurso' },
      { status: 500 }
    );
  }
}

