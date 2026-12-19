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

    // Delete in correct order due to foreign keys
    // OrderItem -> Order -> Match -> StadiumSection
    // Orders also reference Users, so delete OrderItems first, then Orders, then Matches and StadiumSections
    
    const deletedOrderItems = await prisma.orderItem.deleteMany({});
    const deletedOrders = await prisma.order.deleteMany({});
    const deletedStadiumSections = await prisma.stadiumSection.deleteMany({});
    const deletedMatches = await prisma.match.deleteMany({});

    return Response.json(
      {
        message: "Database cleared successfully",
        deleted: {
          orderItems: deletedOrderItems.count,
          orders: deletedOrders.count,
          stadiumSections: deletedStadiumSections.count,
          matches: deletedMatches.count,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error clearing database:", error);
    return Response.json(
      { error: "Failed to clear database" },
      { status: 500 }
    );
  }
}
