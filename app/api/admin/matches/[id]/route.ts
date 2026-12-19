import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session || (session.user as any)?.role !== "ADMIN") {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { stadiumSections, homeTeam, awayTeam, competition } = body;

    // Get the current match to find section info
    const match = await prisma.match.findUnique({
      where: { id },
      include: { stadiumSections: true },
    });

    if (!match) {
      return Response.json(
        { error: "Match not found" },
        { status: 404 }
      );
    }

    // Update match details if provided
    const updateData: any = {};
    if (homeTeam !== undefined && homeTeam !== null) updateData.homeTeam = homeTeam;
    if (awayTeam !== undefined && awayTeam !== null) updateData.awayTeam = awayTeam;
    if (competition !== undefined && competition !== null) updateData.competition = competition;

    // Update stadium sections if provided
    if (stadiumSections && Array.isArray(stadiumSections)) {
      for (const updatedSection of stadiumSections) {
        const currentSection = match.stadiumSections.find(
          (s) => s.id === updatedSection.id
        );

        if (!currentSection) {
          return Response.json(
            { error: `Section ${updatedSection.id} not found` },
            { status: 404 }
          );
        }

        // Max capacity is the current totalCapacity
        const maxCapacity = currentSection.totalCapacity;

        if (updatedSection.totalCapacity > maxCapacity) {
          return Response.json(
            { 
              error: `Capacity for section "${currentSection.name}" cannot exceed ${maxCapacity}.` 
            },
            { status: 400 }
          );
        }

        if (updatedSection.totalCapacity < currentSection.soldTickets) {
          return Response.json(
            { 
              error: `Capacity for section "${currentSection.name}" cannot be less than already sold tickets (${currentSection.soldTickets}).` 
            },
            { status: 400 }
          );
        }

        // Update the section
        await prisma.stadiumSection.update({
          where: { id: updatedSection.id },
          data: {
            totalCapacity: updatedSection.totalCapacity,
          },
        });
      }
    }

    // Update match if there are changes
    if (Object.keys(updateData).length > 0) {
      await prisma.match.update({
        where: { id },
        data: updateData,
      });
    }

    // Fetch and return the updated match
    const updatedMatch = await prisma.match.findUnique({
      where: { id },
      include: { stadiumSections: true },
    });

    return Response.json(updatedMatch, { status: 200 });
  } catch (error) {
    console.error("Error updating match:", error);
    return Response.json(
      { error: "Failed to update match" },
      { status: 500 }
    );
  }
}
