import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const createMatchSchema = z.object({
  homeTeam: z.string().min(1),
  awayTeam: z.string().min(1),
  date: z.string().datetime(),
  startTime: z.string().datetime(),
  sections: z.array(z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    totalCapacity: z.number().int().positive(),
    pricePerTicket: z.number().positive(),
  })),
});

export const createOrderSchema = z.object({
  matchId: z.string().min(1),
  items: z.array(z.object({
    sectionId: z.string().min(1),
    quantity: z.number().int().positive(),
  })).min(1),
  cardNumber: z.string().regex(/^\d{16}$/),
  cardHolder: z.string().min(2),
  expiryDate: z.string().regex(/^\d{2}\/\d{2}$/),
  cvv: z.string().regex(/^\d{3}$/),
});

export const updateSectionSalesSchema = z.object({
  sectionId: z.string().min(1),
  soldTickets: z.number().int().nonnegative(),
});
