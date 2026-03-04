import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all locations
export async function GET() {
  try {
    const locations = await prisma.location.findMany({
      orderBy: {
        city: 'asc'
      }
    });
    return NextResponse.json(locations);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des emplacements' },
      { status: 500 }
    );
  }
}

// POST new location
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      city, 
      addresses, 
      phone, 
      hours, 
      accessibility, 
      languages, 
      transport, 
      googleMaps, 
      appleMaps 
    } = body;

    if (!city || !addresses || !phone || !hours) {
      return NextResponse.json(
        { error: 'Les champs requis doivent être remplis' },
        { status: 400 }
      );
    }

    const location = await prisma.location.create({
      data: {
        city,
        addresses,
        phone,
        hours,
        accessibility,
        languages,
        transport,
        googleMaps,
        appleMaps
      }
    });

    return NextResponse.json(location, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la création de l'emplacement" },
      { status: 500 }
    );
  }
}
