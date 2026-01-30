import { Navigation } from "@/components/Navigation";

export default function About() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      <div className="pt-32 container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-5xl font-display font-bold mb-8">About Skyline Travels</h1>
        <p className="text-xl text-muted-foreground leading-relaxed mb-12">
          We are dedicated to helping you find the perfect stay at the best price. 
          By comparing hundreds of travel sites at once, we ensure you never overpay for your vacation.
        </p>
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600" 
          alt="Our Team"
          className="rounded-3xl shadow-2xl mb-12 w-full object-cover h-[400px]"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 bg-white rounded-2xl border border-border">
            <h3 className="font-bold text-lg mb-2">Best Prices</h3>
            <p className="text-muted-foreground">We compare millions of routes and hotels to find you the absolute best deals available online.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-border">
            <h3 className="font-bold text-lg mb-2">Trusted Reviews</h3>
            <p className="text-muted-foreground">Verified reviews from real travelers help you make informed decisions for your trip.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-border">
            <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
            <p className="text-muted-foreground">Our customer support team is always available to assist you with any questions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
