import { prisma } from "@/lib/prisma";

export async function GET() {
  const result = await prisma.patientRequest.create({
    data: {
      motifs: ["Test"],
      painLevel: 5,
      prenom: "Anas",
      nom: "Benider",
      telephone: "0600000000",
      email: "test@test.com"
    }
  });

  return Response.json(result);
}