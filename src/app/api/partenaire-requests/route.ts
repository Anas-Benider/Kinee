import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST new partenaire request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      prenom,
      nom,
      entreprise,
      secteur,
      email,
      telephone,
      proposition,
      contactPreference
    } = body;

    // Validation
    if (!prenom || !nom || !entreprise || !secteur || !email || !telephone) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      );
    }

    const partenaireRequest = await prisma.partenaireRequest.create({
      data: {
        prenom,
        nom,
        entreprise,
        secteur,
        email,
        telephone,
        proposition,
        contactPreference: contactPreference || 'email',
        status: 'pending'
      }
    });

    return NextResponse.json(partenaireRequest, { status: 201 });
  } catch (error) {
    console.error('Error creating partenaire request:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création de la demande partenaire' },
      { status: 500 }
    );
  }
}

// GET all partenaire requests (for admin)
export async function GET() {
  try {
    const partenaireRequests = await prisma.partenaireRequest.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(partenaireRequests);
  } catch (error) {
    console.error('Error fetching partenaire requests:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des demandes partenaires' },
      { status: 500 }
    );
  }
}
