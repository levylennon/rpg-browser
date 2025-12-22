import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Profession from '@/models/Profession';

// GET - Listar todas as profissões
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const professions = await Profession.find({}).sort({ name: 1 });
    return NextResponse.json(professions);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao buscar profissões' },
      { status: 500 }
    );
  }
}

// POST - Criar nova profissão
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    // Validar campos obrigatórios
    if (!body.name) {
      return NextResponse.json(
        { error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }


    const existing = await Profession.findOne({ name: body.name });
    if (existing) {
      return NextResponse.json(
        { error: 'Já existe uma profissão com este nome. Tente um nome diferente.' },
        { status: 400 }
      );
    }

    const profession = await Profession.create(body);
    return NextResponse.json(profession, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erro ao criar profissão' },
      { status: 500 }
    );
  }
}

