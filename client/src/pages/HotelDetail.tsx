import { Navigation } from "@/components/Navigation";
import { useHotel } from "@/hooks/use-hotels";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useRoute } from "wouter";
import { 
  Star, MapPin, Wifi, Waves, Dumbbell, Coffee, 
  Car, Share2, Heart, CheckCircle2, ArrowUpRight 
} from "lucide-react";

export default function HotelDetail() {
  const [, params] = useRoute("/hotel/:id");
  const id = Number(params?.id);
  const { data: hotel, isLoading, isError } = useHotel(id);

  if (isLoading) return <DetailSkeleton />;
  if (isError || !hotel) return <div className="pt-32 text-center">Hotel not found</div>;

  const amenitiesMap: Record<string, React.ReactNode> = {
    "Wifi": <Wifi className="w-5 h-5" />,
    "Pool": <Waves className="w-5 h-5" />,
    "Gym": <Dumbbell className="w-5 h-5" />,
    "Breakfast": <Coffee className="w-5 h-5" />,
    "Parking": <Car className="w-5 h-5" />,
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      {/* Hero Gallery */}
      <div className="pt-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[500px] rounded-3xl overflow-hidden mb-8 shadow-sm">
          <div className="md:col-span-2 md:row-span-2 relative group cursor-pointer">
            <img 
              src={hotel.imageUrl} 
              alt={hotel.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {/* Placeholder Gallery Images */}
          <div className="bg-muted relative group overflow-hidden cursor-pointer">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="bg-muted relative group overflow-hidden cursor-pointer">
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="bg-muted relative group overflow-hidden cursor-pointer">
            <img src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="bg-muted relative group overflow-hidden cursor-pointer flex items-center justify-center bg-black/5">
            <span className="text-muted-foreground font-medium">+12 Photos</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-accent/10 text-accent-foreground hover:bg-accent/20">
                  <Star className="w-3 h-3 fill-current mr-1" />
                  {Number(hotel.rating).toFixed(1)} Excellent
                </Badge>
                <span className="text-muted-foreground text-sm">240 reviews</span>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Heart className="w-5 h-5" /></Button>
              </div>
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">{hotel.name}</h1>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-5 h-5 mr-2 text-primary" />
              {hotel.location}
              <Button variant="link" className="text-primary h-auto p-0 ml-4 font-semibold">View on map</Button>
            </div>
          </div>

          <div className="border-t border-border/50" />

          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold mb-4">About this hotel</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {hotel.description}
              <br/><br/>
              Escape to a world of luxury and comfort. Whether you're here for business or leisure, our hotel offers the perfect blend of modern amenities and timeless hospitality. Enjoy breathtaking views, exquisite dining, and a relaxing spa experience.
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Popular Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {(hotel.amenities as string[]).map((amenity, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-secondary">
                  <span className="text-primary">
                    {amenitiesMap[amenity] || <CheckCircle2 className="w-5 h-5" />}
                  </span>
                  <span className="font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Price Comparison */}
        <div className="relative">
          <div className="sticky top-32 p-6 rounded-3xl bg-white border border-border shadow-xl shadow-primary/5">
            <h3 className="text-xl font-bold mb-6">Compare Prices</h3>
            
            <div className="space-y-4">
              {hotel.prices && hotel.prices.length > 0 ? (
                hotel.prices.sort((a, b) => a.price - b.price).map((deal, index) => (
                  <div 
                    key={deal.id} 
                    className={`p-4 rounded-xl border transition-all ${
                      index === 0 
                        ? 'border-primary bg-primary/5 ring-1 ring-primary/20' 
                        : 'border-border bg-white hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-lg">{deal.provider}</span>
                      {index === 0 && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">
                          Best Deal
                        </span>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-2xl font-bold text-foreground">${deal.price}</span>
                        <span className="text-sm text-muted-foreground">/night</span>
                      </div>
                      <Button asChild size="sm" className={index === 0 ? "bg-primary" : "bg-secondary text-foreground hover:bg-secondary/80"}>
                        <a href={deal.url} target="_blank" rel="noreferrer">
                          View <ArrowUpRight className="w-4 h-4 ml-1" />
                        </a>
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No prices currently available.
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <Button className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/20">
                Check Availability
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-3">
                Prices may vary depending on dates selected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      <div className="pt-24 container mx-auto px-4">
        <Skeleton className="h-[400px] w-full rounded-3xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-64 w-full mt-8" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
