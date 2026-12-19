import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session || (session.user as any)?.role !== "ADMIN") {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { awayTeam, competition, date } = body;

    if (!awayTeam || !date) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Barcelona is always home team
    const homeTeam = "Barcelona";

    // Define stand capacities based on Camp Nou structure (105,000 total)
    const stands = [
      { name: "South", regularCapacity: 14500, vipCapacity: 500, regularPrice: 50, vipPrice: 100 },
      { name: "North", regularCapacity: 14500, vipCapacity: 500, regularPrice: 50, vipPrice: 100 },
      { name: "West", regularCapacity: 32500, vipCapacity: 5000, regularPrice: 75, vipPrice: 120 },
      { name: "East", regularCapacity: 34100, vipCapacity: 3400, regularPrice: 75, vipPrice: 120 },
    ];

    // Generate match ID
    const matchId = `match-${homeTeam.toLowerCase()}-${awayTeam.toLowerCase()}-${Date.now()}`;

    // Create sections for each stand
    const sections: Array<{
      id: string;
      name: string;
      category: string;
      totalCapacity: number;
      originalCapacity: number;
      pricePerTicket: number;
      soldTickets: number;
    }> = [];
    stands.forEach((stand, index) => {
      // Regular seating
      sections.push({
        id: `section-${stand.name.toLowerCase()}-regular-${Date.now()}-${index}`,
        name: `${stand.name} - Regular Seating`,
        category: "Cat1",
        totalCapacity: stand.regularCapacity,
        originalCapacity: stand.regularCapacity,
        pricePerTicket: stand.regularPrice,
        soldTickets: 0,
      });

      // VIP seating
      sections.push({
        id: `section-${stand.name.toLowerCase()}-vip-${Date.now()}-${index}`,
        name: `${stand.name} - VIP`,
        category: "Cat1Premium",
        totalCapacity: stand.vipCapacity,
        originalCapacity: stand.vipCapacity,
        pricePerTicket: stand.vipPrice,
        soldTickets: 0,
      });
    });

    // Create match with sections
    const match = await prisma.match.create({
      data: {
        id: matchId,
        homeTeam,
        awayTeam,
        date: new Date(date),
        startTime: new Date(date),
        status: "UPCOMING",
        competition: competition || "LEAGUE",
        stadiumSections: {
          create: sections,
        },
      },
      include: {
        stadiumSections: true,
      },
    });

    return Response.json(match, { status: 201 });
  } catch (error) {
    console.error("Error creating match:", error);
    return Response.json(
      { error: "Failed to create match" },
      { status: 500 }
    );
  }
}
