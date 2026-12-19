import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session || (session.user as any).role !== "ADMIN") {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get all matches with their sales data
    const matches = await prisma.match.findMany({
      include: {
        stadiumSections: {
          include: {
            orderItems: true,
          },
        },
        orders: true,
      },
      orderBy: {
        date: "desc",
      },
    });

    const stats = matches.map((match) => {
      let totalRevenue = 0;
      let totalTicketsSold = 0;

      match.stadiumSections.forEach((section) => {
        const sectionRevenue = section.soldTickets * section.pricePerTicket;
        totalRevenue += sectionRevenue;
        totalTicketsSold += section.soldTickets;
      });

      return {
        id: match.id,
        homeTeam: match.homeTeam,
        awayTeam: match.awayTeam,
        date: match.date,
        status: match.status,
        totalTicketsSold,
        totalRevenue,
        sections: match.stadiumSections.map((section) => ({
          id: section.id,
          name: section.name,
          category: section.category,
          totalCapacity: section.totalCapacity,
          soldTickets: section.soldTickets,
          availableTickets: section.totalCapacity - section.soldTickets,
          pricePerTicket: section.pricePerTicket,
          revenue: section.soldTickets * section.pricePerTicket,
        })),
      };
    });

    return Response.json(stats);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch admin stats" },
      { status: 500 }
    );
  }
}
