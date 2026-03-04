import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all testimonials
export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(testimonials);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des témoignages' },
      { status: 500 }
    );
  }
}

// POST new testimonial
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, content, visitDate } = body;

    if (!name || !content || !visitDate) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    const testimonial = await prisma.testimonial.create({
      data: {
        name,
        content,
        visitDate
      }
    });

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la création du témoignage' },
      { status: 500 }
    );
  }
}
