import { db } from "./db";
import {
  hotels,
  prices,
  type Hotel,
  type InsertHotel,
  type Price,
  type InsertPrice,
  type HotelWithPrices
} from "@shared/schema";
import { eq, ilike, or } from "drizzle-orm";

export interface IStorage {
  getHotels(query?: string): Promise<Hotel[]>;
  getHotel(id: number): Promise<HotelWithPrices | undefined>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;
  addPrice(price: InsertPrice): Promise<Price>;
  clearPrices(hotelId: number): Promise<void>; // For re-crawling
}

export class DatabaseStorage implements IStorage {
  async getHotels(query?: string): Promise<Hotel[]> {
    if (query) {
      return await db.select().from(hotels).where(
        or(
          ilike(hotels.name, `%${query}%`),
          ilike(hotels.location, `%${query}%`)
        )
      );
    }
    return await db.select().from(hotels);
  }

  async getHotel(id: number): Promise<HotelWithPrices | undefined> {
    const hotel = await db.select().from(hotels).where(eq(hotels.id, id));
    if (hotel.length === 0) return undefined;

    const hotelPrices = await db.select().from(prices).where(eq(prices.hotelId, id));
    
    return {
      ...hotel[0],
      prices: hotelPrices
    };
  }

  async createHotel(hotel: InsertHotel): Promise<Hotel> {
    const [newHotel] = await db.insert(hotels).values(hotel).returning();
    return newHotel;
  }

  async addPrice(price: InsertPrice): Promise<Price> {
    const [newPrice] = await db.insert(prices).values(price).returning();
    return newPrice;
  }

  async clearPrices(hotelId: number): Promise<void> {
    await db.delete(prices).where(eq(prices.hotelId, hotelId));
  }
}

export const storage = new DatabaseStorage();
