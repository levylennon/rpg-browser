import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Resource from '@/models/Resource';

// GET - Listar todos os recursos
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const resources = await Resource.find({}).sort({ name: 1 });
    return NextResponse.json(resources);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar recursos' },
      { status: 500 }
    );
  }
}

// POST - Criar novo recurso
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Remover id do body se existir (não será usado)
    delete body.id;
    delete body._id;

    const resource = await Resource.create(body);
    return NextResponse.json(resource, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao criar recurso' },
      { status: 500 }
    );
  }
}

