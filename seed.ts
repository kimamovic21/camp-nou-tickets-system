import { prisma } from "./lib/prisma";

async function main() {
  // Create a test match with proper stadium structure
  const stands = [
    { name: "Jug (Gol Sud)", regularCapacity: 14500, vipCapacity: 500, regularPrice: 50, vipPrice: 100 },
    { name: "Sjever (Gol Nord)", regularCapacity: 14500, vipCapacity: 500, regularPrice: 50, vipPrice: 100 },
    { name: "Zapad (Tribuna)", regularCapacity: 32500, vipCapacity: 5000, regularPrice: 75, vipPrice: 120 },
    { name: "Istok (Lateral)", regularCapacity: 34100, vipCapacity: 3400, regularPrice: 75, vipPrice: 120 },
  ];

  const sections: Array<{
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
      name: `${stand.name} - Obična mjesta`,
      category: "Cat1",
      totalCapacity: stand.regularCapacity,
      originalCapacity: stand.regularCapacity,
      pricePerTicket: stand.regularPrice,
      soldTickets: 0,
    });

    // VIP seating
    sections.push({
      name: `${stand.name} - VIP`,
      category: "Cat1Premium",
      totalCapacity: stand.vipCapacity,
      originalCapacity: stand.vipCapacity,
      pricePerTicket: stand.vipPrice,
      soldTickets: 0,
    });
  });

  const match = await prisma.match.create({
    data: {
      homeTeam: "Barcelona",
      awayTeam: "Real Madrid",
      date: new Date("2026-12-20T21:00:00Z"),
      startTime: new Date("2026-12-20T21:00:00Z"),
      status: "UPCOMING",
      competition: "LEAGUE",
      stadiumSections: {
        create: sections,
      },
    },
    include: {
      stadiumSections: true,
    },
  });

  console.log("Match created:", match);
  console.log(`Access it at: http://localhost:3000/matches/${match.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
