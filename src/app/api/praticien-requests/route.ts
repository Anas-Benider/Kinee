import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST new praticien request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      jobType,
      profession,
      experienceYears,
      aboutMe,
      prenom,
      nom,
      email,
      telephone,
      cvUrl
    } = body;

    // Validation
    if (!prenom || !nom || !email || !telephone || !jobType || !profession) {
      return NextResponse.json(
        { error: 'Les champs obligatoires doivent être remplis' },
        { status: 400 }
      );
    }

    const praticienRequest = await prisma.praticienRequest.create({
      data: {
        jobType,
        profession,
        experienceYears: experienceYears || 5,
        aboutMe,
        prenom,
        nom,
        email,
        telephone,
        cvUrl,
        status: 'pending'
      }
    });

    return NextResponse.json(praticienRequest, { status: 201 });
  } catch (error) {
    console.error('Error creating praticien request:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création de la candidature' },
      { status: 500 }
    );
  }
}

// GET all praticien requests (for admin)
export async function GET() {
  try {
    const praticienRequests = await prisma.praticienRequest.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return NextResponse.json(praticienRequests);
  } catch (error) {
    console.error('Error fetching praticien requests:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des candidatures' },
      { status: 500 }
    );
  }
}
