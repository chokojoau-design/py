import { Navigation } from "@/components/Navigation";
import { motion } from "framer-motion";

const destinations = [
  { name: "Paris, France", img: "https://images.unsplash.com/photo-1499856871940-a09627c6d7db?auto=format&fit=crop&w=800" },
  { name: "Tokyo, Japan", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800" },
  { name: "New York, USA", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800" },
  { name: "Santorini, Greece", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800" },
  { name: "Bali, Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800" },
  { name: "Dubai, UAE", img: "https://images.unsplash.com/photo-1512453979798-5ea936a7fe65?auto=format&fit=crop&w=800" },
];

export default function Destinations() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      <div className="pt-32 container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold mb-4">Popular Destinations</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the world's most sought-after locations. From bustling cities to serene beaches, find your perfect getaway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
            >
              <img 
                src={dest.img} 
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-white text-2xl font-bold font-display mb-1 translate-y-2 transition-transform group-hover:translate-y-0">
                    {dest.name}
                  </h3>
                  <div className="text-white/80 text-sm opacity-0 transition-opacity group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                    View 240+ properties
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
