import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all partners
export async function GET() {
  try {
    const partners = await prisma.partner.findMany({
      orderBy: {
        name: 'asc'
      }
    });
    return NextResponse.json(partners);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des partenaires' },
      { status: 500 }
    );
  }
}

// POST new partner
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, logoUrl, website } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Le nom est requis' },
        { status: 400 }
      );
    }

    const partner = await prisma.partner.create({
      data: {
        name,
        logoUrl,
        website
      }
    });

    return NextResponse.json(partner, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la création du partenaire' },
      { status: 500 }
    );
  }
}
