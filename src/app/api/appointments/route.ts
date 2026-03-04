import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all appointments
export async function GET() {
  try {
    const appointments = await prisma.appointment.findMany({
      orderBy: {
        date: 'asc'
      }
    });
    return NextResponse.json(appointments);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des rendez-vous' },
      { status: 500 }
    );
  }
}

// POST new appointment
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, date, reason, locationId } = body;

    if (!firstName || !lastName || !email || !phone || !date || !reason || !locationId) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    const appointment = await prisma.appointment.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        date: new Date(date),
        reason,
        locationId,
        status: 'pending'
      }
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la création du rendez-vous' },
      { status: 500 }
    );
  }
}
