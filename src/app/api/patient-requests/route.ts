import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST new patient request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      motifs,
      details,
      painLevel,
      antecedents,
      traitements,
      ordonnanceUrl,
      prenom,
      nom,
      dateNaissance,
      telephone,
      email
    } = body;

    // Validation
    if (!prenom || !nom || !telephone || !email) {
      return NextResponse.json(
        { error: 'Les champs prénom, nom, téléphone et email sont requis' },
        { status: 400 }
      );
    }

    const patientRequest = await prisma.patientRequest.create({
      data: {
        motifs: motifs || [],
        details,
        painLevel: painLevel || 5,
        antecedents,
        traitements,
        ordonnanceUrl,
        prenom,
        nom,
        dateNaissance,
        telephone,
        email,
        status: 'pending'
      }
    });

    return NextResponse.json(patientRequest, { status: 201 });
  } catch (error) {
    console.error('Error creating patient request:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création de la demande patient' },
      { status: 500 }
    );
  }
}

// GET all patient requests (for admin)
export async function GET() {
  try {
    const patientRequests = await prisma.patientRequest.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(patientRequests);
  } catch (error) {
    console.error('Error fetching patient requests:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des demandes' },
      { status: 500 }
    );
  }
}
