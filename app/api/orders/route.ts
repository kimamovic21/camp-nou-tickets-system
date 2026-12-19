import { prisma } from "@/lib/prisma";
import { createOrderSchema } from "@/lib/validations";
import { auth } from "@/auth";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { matchId, items, cardNumber, cardHolder, expiryDate, cvv } = createOrderSchema.parse(body);

    // Get user
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Check if user is admin
    if (user.role === "ADMIN") {
      return Response.json(
        { error: "Admin users cannot purchase tickets" },
        { status: 403 }
      );
    }

    // Get match
    const match = await prisma.match.findUnique({
      where: { id: matchId },
      include: { stadiumSections: true },
    });

    if (!match) {
      return Response.json(
        { error: "Match not found" },
        { status: 404 }
      );
    }

    // Calculate total price and validate availability
    let totalPrice = 0;
    const orderItems = [];
    let totalQuantity = 0;

    // Check total quantity limit (max 4 tickets per user)
    for (const item of items) {
      totalQuantity += item.quantity;
    }

    if (totalQuantity > 4) {
      return Response.json(
        {
          error: `Maximum 4 tickets allowed per purchase. You selected ${totalQuantity} tickets.`,
        },
        { status: 400 }
      );
    }

    for (const item of items) {
      const section = match.stadiumSections.find(
        (s) => s.id === item.sectionId
      );

      if (!section) {
        return Response.json(
          { error: `Section ${item.sectionId} not found` },
          { status: 404 }
        );
      }

      const availableTickets =
        section.totalCapacity - section.soldTickets;

      if (item.quantity > availableTickets) {
        return Response.json(
          {
            error: `Not enough tickets available in ${section.name}. Available: ${availableTickets}`,
          },
          { status: 400 }
        );
      }

      const subtotal = item.quantity * section.pricePerTicket;
      totalPrice += subtotal;

      orderItems.push({
        sectionId: item.sectionId,
        quantity: item.quantity,
        pricePerTicket: section.pricePerTicket,
        subtotal,
      });
    }

    // Create order with items
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        matchId,
        totalPrice,
        status: "COMPLETED",
        paymentMethod: "CREDIT_CARD",
        paymentStatus: "PAID",
        orderItems: {
          create: orderItems,
        },
      },
      include: {
        orderItems: true,
      },
    });

    // Update sold tickets in stadium sections
    for (const item of items) {
      await prisma.stadiumSection.update({
        where: { id: item.sectionId },
        data: {
          soldTickets: {
            increment: item.quantity,
          },
        },
      });
    }

    return Response.json(order, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: error.flatten() },
        { status: 400 }
      );
    }

    return Response.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: {
        match: true,
        orderItems: {
          include: {
            section: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(orders);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
