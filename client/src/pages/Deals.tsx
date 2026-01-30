import { Navigation } from "@/components/Navigation";
import { useHotels } from "@/hooks/use-hotels";
import { HotelCard } from "@/components/HotelCard";
import { Badge } from "@/components/ui/badge";
import { Tag } from "lucide-react";

export default function Deals() {
  const { data: hotels } = useHotels();

  // Simulate "deals" by filtering simulated data or just showing a subset
  const deals = hotels?.slice(0, 4) || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      <div className="pt-32 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-red-100 text-red-600 hover:bg-red-200 px-3 py-1">
                <Tag className="w-3 h-3 mr-1" /> Limited Time Offers
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold">Exclusive Deals</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Save big on your next vacation with these hand-picked offers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {deals.map((hotel) => (
            <div key={hotel.id} className="relative">
              <div className="absolute -top-3 -right-3 z-10 bg-accent text-accent-foreground font-bold px-4 py-2 rounded-full shadow-lg transform rotate-3">
                -30% OFF
              </div>
              <HotelCard hotel={hotel} featured />
            </div>
          ))}
        </div>

        {!deals.length && (
           <div className="text-center py-20 bg-muted/30 rounded-3xl">
             <h3 className="text-xl font-bold">No deals available right now</h3>
             <p className="text-muted-foreground">Check back later for new offers.</p>
           </div>
        )}
      </div>
    </div>
  );
}
