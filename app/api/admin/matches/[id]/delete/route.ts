import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function DELETE(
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

    // Find match first to get details
    const match = await prisma.match.findUnique({
      where: { id },
    });

    if (!match) {
      return Response.json(
        { error: "Match not found" },
        { status: 404 }
      );
    }

    // Delete the match - cascade will handle orders, orderItems, stadiumSections
    await prisma.match.delete({
      where: { id },
    });

    return Response.json(
      {
        message: "Match deleted successfully",
        deletedMatch: {
          id: match.id,
          homeTeam: match.homeTeam,
          awayTeam: match.awayTeam,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting match:", error);
    return Response.json(
      { error: "Failed to delete match" },
      { status: 500 }
    );
  }
}
