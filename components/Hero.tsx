import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full bg-brand-red text-brand-yellow overflow-hidden border-b-8 border-brand-yellow">
      {/* Decorative Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FACC15' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10 text-center">
        <div className="inline-block border-2 border-brand-yellow bg-brand-maroon px-4 py-1 rounded-full text-xs md:text-sm font-bold tracking-widest mb-6 animate-pulse">
          HAPPY SANKRANTHI
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black mb-4 drop-shadow-lg leading-tight">
          SPECIAL <span className="text-white">FESTIVAL</span> OFFERS
        </h1>
        
        <p className="text-xl md:text-3xl font-light mb-8 text-brand-cream max-w-3xl mx-auto">
          On Authentic <span className="font-bold text-brand-yellow">Pickles</span>, <span className="font-bold text-brand-yellow">Sweets</span> & <span className="font-bold text-brand-yellow">Hot Items</span>
        </p>
        
        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-brand-yellow/30 inline-block mb-10">
          <p className="text-lg md:text-xl font-bold">Now available on our website!</p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#menu" className="bg-brand-yellow text-brand-maroon px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:scale-105 transition-all shadow-xl">
            Order Now
          </a>
          <a href="#contact" className="bg-transparent border-2 border-brand-yellow text-brand-yellow px-8 py-3 rounded-full font-bold text-lg hover:bg-brand-yellow hover:text-brand-maroon transition-all">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
