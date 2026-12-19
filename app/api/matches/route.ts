import { prisma } from "@/lib/prisma";
import { createMatchSchema } from "@/lib/validations";
import { auth } from "@/auth";
import { z } from "zod";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const matches = await prisma.match.findMany({
      where: status ? { status: status as "UPCOMING" | "ACTIVE" | "FINISHED" | "CANCELLED" } : {},
      include: {
        stadiumSections: true,
      },
      orderBy: {
        date: "asc",
      },
    });

    return Response.json(matches);
  } catch (error) {
    console.error("Error fetching matches:", error);
    return Response.json(
      { error: "Failed to fetch matches", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session || (session.user as any).role !== "ADMIN") {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { homeTeam, awayTeam, date, startTime, sections } = createMatchSchema.parse(body);

    const match = await prisma.match.create({
      data: {
        homeTeam,
        awayTeam,
        date: new Date(date),
        startTime: new Date(startTime),
        stadiumSections: {
          create: sections.map((section: any) => ({
            name: section.name,
            category: section.category,
            totalCapacity: section.totalCapacity,
            originalCapacity: section.totalCapacity,
            pricePerTicket: section.pricePerTicket,
            soldTickets: 0,
          })),
        },
      },
      include: {
        stadiumSections: true,
      },
    });

    return Response.json(match, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: error.flatten() },
        { status: 400 }
      );
    }

    return Response.json(
      { error: "Failed to create match" },
      { status: 500 }
    );
  }
}
