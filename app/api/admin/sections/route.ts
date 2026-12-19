import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { updateSectionSalesSchema } from "@/lib/validations";
import { z } from "zod";

export async function PATCH(request: Request) {
  try {
    const session = await auth();

    if (!session || (session.user as any).role !== "ADMIN") {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { sectionId, soldTickets } = updateSectionSalesSchema.parse(body);

    const section = await prisma.stadiumSection.update({
      where: { id: sectionId },
      data: { soldTickets },
    });

    return Response.json(section);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: error.flatten() },
        { status: 400 }
      );
    }

    return Response.json(
      { error: "Failed to update section" },
      { status: 500 }
    );
  }
}
