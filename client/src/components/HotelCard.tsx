import { Link } from "wouter";
import { Star, MapPin, ArrowRight } from "lucide-react";
import { type Hotel } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface HotelCardProps {
  hotel: Hotel;
  featured?: boolean;
}

export function HotelCard({ hotel, featured = false }: HotelCardProps) {
  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${featured ? 'md:col-span-2 md:flex md:flex-row' : 'flex flex-col'}`}>
      {/* Image Container */}
      <div className={`relative overflow-hidden ${featured ? 'md:w-3/5 h-64 md:h-auto' : 'h-56'}`}>
        {/* Unsplash image with fallback */}
        <img 
          src={hotel.imageUrl} 
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="font-bold text-sm text-foreground">{Number(hotel.rating).toFixed(1)}</span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-start justify-between mb-2">
            <span className="text-primary text-xs font-bold uppercase tracking-wider bg-primary/10 px-2 py-1 rounded-md">
              Best Seller
            </span>
          </div>
          
          <Link href={`/hotel/${hotel.id}`} className="block">
            <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {hotel.name}
            </h3>
          </Link>
          
          <div className="flex items-center text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 text-primary" />
            {hotel.location}
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
            {hotel.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Starting from</span>
            <span className="text-lg font-bold text-foreground">$129<span className="text-sm font-normal text-muted-foreground">/night</span></span>
          </div>
          <Link href={`/hotel/${hotel.id}`}>
            <Button size="sm" className="rounded-full px-6 group-hover:bg-primary group-hover:text-primary-foreground">
              View Deal <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
