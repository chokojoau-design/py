import { Navigation } from "@/components/Navigation";
import { HotelCard } from "@/components/HotelCard";
import { useHotels } from "@/hooks/use-hotels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar, Users, Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { data: hotels, isLoading } = useHotels();
  const [searchValue, setSearchValue] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchValue)}`);
    } else {
      setLocation("/search");
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image - Maldives/Tropical */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=2574&auto=format&fit=crop" 
            alt="Paradise Beach"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 text-shadow-lg leading-tight">
              Find Your Next <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                Great Adventure
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Compare prices from top booking sites and save up to 40% on your next hotel stay.
            </p>
          </motion.div>

          {/* Search Bar - Floating Glassmorphism */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 p-2 md:p-3 rounded-full shadow-2xl"
          >
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
              <div className="flex-1 relative w-full group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 group-focus-within:text-white" />
                <Input 
                  className="w-full h-12 md:h-14 pl-12 bg-transparent border-transparent text-white placeholder:text-white/60 focus:bg-white/10 rounded-full transition-all focus:ring-0 text-lg"
                  placeholder="Where are you going?"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
              
              <div className="hidden md:block w-px h-8 bg-white/20 mx-2" />

              <div className="w-full md:w-auto flex-1 relative group">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="w-full h-12 md:h-14 pl-12 justify-start text-white/60 hover:text-white hover:bg-white/10 rounded-full text-lg font-normal"
                >
                  Check-in — Check-out
                </Button>
              </div>

              <div className="hidden md:block w-px h-8 bg-white/20 mx-2" />
              
              <Button 
                size="lg" 
                className="w-full md:w-auto rounded-full h-12 md:h-14 px-8 bg-primary hover:bg-primary/90 text-white font-semibold text-lg shadow-lg hover:shadow-primary/40 transition-all"
                type="submit"
              >
                Search
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Featured Hotels Section */}
      <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Featured Destinations
            </h2>
            <p className="text-muted-foreground max-w-xl text-lg">
              Hand-picked selections for your next unforgettable journey.
            </p>
          </div>
          <Button variant="outline" className="rounded-full">
            View All Offers
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotels?.slice(0, 6).map((hotel, index) => (
              <motion.div
                key={hotel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={index === 0 ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <HotelCard hotel={hotel} featured={index === 0} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-4 text-foreground">
            Get Exclusive Deals
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Subscribe to our newsletter and save 20% on your first booking.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input 
              placeholder="Enter your email" 
              className="bg-white border-primary/20 h-12 rounded-full px-6" 
            />
            <Button className="rounded-full h-12 px-8">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
          <p>© 2024 Skyline Travels. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
