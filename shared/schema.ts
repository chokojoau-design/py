import { pgTable, text, serial, integer, boolean, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  imageUrl: text("image_url").notNull(),
  amenities: jsonb("amenities").$type<string[]>().notNull(), // Wifi, Pool, etc.
});

export const prices = pgTable("prices", {
  id: serial("id").primaryKey(),
  hotelId: integer("hotel_id").notNull(),
  provider: text("provider").notNull(), // e.g., "Expedia", "Booking.com"
  price: integer("price").notNull(),
  url: text("url").notNull(), // Link to the deal
});

export const insertHotelSchema = createInsertSchema(hotels);
export const insertPriceSchema = createInsertSchema(prices);

export type Hotel = typeof hotels.$inferSelect;
export type InsertHotel = z.infer<typeof insertHotelSchema>;
export type Price = typeof prices.$inferSelect;
export type InsertPrice = z.infer<typeof insertPriceSchema>;

export type HotelWithPrices = Hotel & { prices: Price[] };
