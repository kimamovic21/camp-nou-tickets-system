import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const match = await prisma.match.findUnique({
      where: { id },
      include: {
        stadiumSections: true,
      },
    });

    if (!match) {
      return Response.json(
        { error: "Match not found" },
        { status: 404 }
      );
    }

    return Response.json(match);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch match" },
      { status: 500 }
    );
  }
}
