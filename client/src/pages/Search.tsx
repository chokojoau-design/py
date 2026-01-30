import { Navigation } from "@/components/Navigation";
import { HotelCard } from "@/components/HotelCard";
import { useHotels } from "@/hooks/use-hotels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Search as SearchIcon, MapPin, Filter, SlidersHorizontal, Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function SearchPage() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialQuery = searchParams.get("q") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const { data: hotels, isLoading } = useHotels({ search: query });
  
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      {/* Search Header */}
      <div className="bg-white border-b border-border pt-24 pb-8 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1 max-w-2xl">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destination or hotel name..." 
                className="pl-12 h-12 rounded-xl border-border bg-muted/30 focus:bg-white transition-all text-lg"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="h-12 px-6 rounded-xl gap-2 border-border hover:bg-muted/50">
                <Calendar className="w-4 h-4" /> Dates
              </Button>
              <Button variant="outline" className="h-12 px-6 rounded-xl gap-2 border-border hover:bg-muted/50">
                <Users className="w-4 h-4" /> Guests
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="hidden lg:block space-y-8 sticky top-28 h-fit">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <Button variant="ghost" size="sm" className="text-xs h-auto p-0 text-primary">Reset all</Button>
            </div>
            
            {/* Price Range */}
            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-sm">Price Range</h4>
              <Slider defaultValue={[200]} max={1000} step={10} className="py-4" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$50</span>
                <span>$1000+</span>
              </div>
            </div>

            {/* Star Rating */}
            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-sm">Star Rating</h4>
              <div className="space-y-2">
                {[5, 4, 3, 2].map((rating) => (
                  <div key={rating} className="flex items-center gap-2">
                    <Checkbox id={`star-${rating}`} />
                    <Label htmlFor={`star-${rating}`} className="flex items-center gap-1 cursor-pointer">
                      {rating} Stars <span className="text-muted-foreground text-xs ml-auto">(24)</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm">Amenities</h4>
              <div className="space-y-2">
                {["Free Wifi", "Pool", "Spa", "Gym", "Parking"].map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2">
                    <Checkbox id={`amenity-${amenity}`} />
                    <Label htmlFor={`amenity-${amenity}`} className="cursor-pointer">{amenity}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">
              {isLoading ? "Searching..." : `${hotels?.length || 0} properties found`}
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
              <select className="bg-white border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-64 border border-border/50 animate-pulse" />
              ))}
            </div>
          ) : hotels && hotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-border/50">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">No hotels found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
              <Button onClick={() => setQuery("")} variant="outline">Clear Search</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Icons for Buttons
import { Calendar, Users } from "lucide-react";
