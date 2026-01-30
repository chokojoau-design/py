import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.hotels.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const hotels = await storage.getHotels(search);
    res.json(hotels);
  });

  app.get(api.hotels.get.path, async (req, res) => {
    const hotel = await storage.getHotel(Number(req.params.id));
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }
    res.json(hotel);
  });

  // Mock crawling endpoint - resets prices and adds new random ones
  app.post(api.hotels.crawl.path, async (req, res) => {
    const hotels = await storage.getHotels();
    let count = 0;
    
    // Simulate crawling logic
    for (const hotel of hotels) {
      await storage.clearPrices(hotel.id);
      
      const providers = [
        { name: "Expedia", base: 100 },
        { name: "Booking.com", base: 95 },
        { name: "Agoda", base: 90 },
        { name: "Hotels.com", base: 105 }
      ];

      // Add 2-3 random prices per hotel
      const selectedProviders = providers.sort(() => 0.5 - Math.random()).slice(0, 3);
      
      for (const p of selectedProviders) {
        // Random variance in price
        const variance = Math.floor(Math.random() * 40) - 20; 
        const price = (p.base * Number(hotel.rating)) + variance;
        
        await storage.addPrice({
          hotelId: hotel.id,
          provider: p.name,
          price: Math.max(50, Math.floor(price)),
          url: `https://example.com/${p.name.toLowerCase()}`
        });
        count++;
      }
    }

    res.json({ message: "Crawl completed successfully", count });
  });

  // Seed initial data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getHotels();
  if (existing.length > 0) return;

  const hotels = [
    {
      name: "Grand Hyatt Seoul",
      location: "Seoul, South Korea",
      description: "Luxury hotel offering stunning views of the Han River and Namsan Mountain.",
      rating: "4.8",
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
      amenities: ["Free Wifi", "Pool", "Spa", "Gym", "Restaurant"]
    },
    {
      name: "Signiel Seoul",
      location: "Seoul, South Korea",
      description: "Located in the Lotte World Tower, offering ultra-luxury rooms with panoramic views.",
      rating: "4.9",
      imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000",
      amenities: ["Free Wifi", "Pool", "Bar", "Gym", "Room Service"]
    },
    {
      name: "Paradise City",
      location: "Incheon, South Korea",
      description: "Integrated resort complex with art gallery, casino, and family-friendly facilities.",
      rating: "4.7",
      imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000",
      amenities: ["Casino", "Theme Park", "Pool", "Kids Zone", "Shopping"]
    },
    {
      name: "Shilla Stay Jeju",
      location: "Jeju, South Korea",
      description: "Modern business hotel located in the heart of Jeju City.",
      rating: "4.5",
      imageUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=1000",
      amenities: ["Free Wifi", "Breakfast", "Meeting Rooms", "Convenience Store"]
    },
    {
      name: "Lotte Hotel Busan",
      location: "Busan, South Korea",
      description: "Premier hotel in Busan's commercial district with easy access to shopping and sights.",
      rating: "4.6",
      imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1000",
      amenities: ["Free Wifi", "Pool", "Sauna", "Direct Mall Access"]
    }
  ];

  for (const h of hotels) {
    const hotel = await storage.createHotel(h);
    
    // Add initial mock prices
    await storage.addPrice({
      hotelId: hotel.id,
      provider: "Booking.com",
      price: Math.floor(200 + Math.random() * 100),
      url: "https://booking.com"
    });
    await storage.addPrice({
      hotelId: hotel.id,
      provider: "Agoda",
      price: Math.floor(180 + Math.random() * 100),
      url: "https://agoda.com"
    });
  }
}
