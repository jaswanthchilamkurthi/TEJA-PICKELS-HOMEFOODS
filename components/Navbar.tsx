import React from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  cartCount: number;
  toggleCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, toggleCart }) => {
  return (
    <nav className="sticky top-0 z-50 bg-brand-red text-white shadow-lg border-b-4 border-brand-yellow">
      <div className="container mx-auto px-4 py-1 flex justify-between items-center h-20 md:h-24">
        {/* Logo / Brand Name */}
        <Link to="/" className="flex items-center gap-2 group relative">
           {/* Logo Container - Increased size and removed circular clipping for the badge shape */}
           <div className="relative -mb-4 z-10 transition-transform duration-300 group-hover:scale-105">
              <div className="absolute inset-0 bg-black/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src="https://image2url.com/r2/bucket1/images/1766672126819-0e7731ac-afe1-4683-80b8-fe51a5ff4081.jpeg" 
                alt="Teja Pickles Logo" 
                className="relative w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none'; 
                  // If image fails, show text fallback (handled by parent layout mostly, but hiding broken img is good)
                }}
              />
           </div>
           
           {/* Text - Hidden on very small screens if logo is large, or adjusted */}
           <div className="flex flex-col ml-2 md:ml-4 pt-2">
             <span className="text-2xl md:text-4xl font-serif font-black tracking-wide text-brand-yellow drop-shadow-md leading-none text-outline-red">
               TEJA
             </span>
             <span className="text-sm md:text-lg font-bold tracking-widest uppercase text-white drop-shadow-sm">
               PICKLES
             </span>
           </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 font-semibold text-brand-cream items-center text-lg">
          <a href="#menu" className="hover:text-brand-yellow transition-colors hover:underline decoration-2 underline-offset-4">Menu</a>
          <a href="#about" className="hover:text-brand-yellow transition-colors hover:underline decoration-2 underline-offset-4">About Us</a>
          <a href="#contact" className="hover:text-brand-yellow transition-colors hover:underline decoration-2 underline-offset-4">Contact</a>
        </div>

        {/* Cart Button */}
        <button 
          onClick={toggleCart} 
          className="relative bg-brand-yellow text-brand-maroon px-5 py-2 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-xl border-2 border-transparent hover:border-brand-gold"
        >
          <i className="fa-solid fa-cart-shopping text-xl"></i>
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white border-2 border-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full animate-bounce">
              {cartCount}
            </span>
          )}
        </button>
      </div>
      
      {/* Mobile Menu Bar */}
      <div className="md:hidden flex justify-around bg-brand-maroon py-3 text-xs font-bold uppercase tracking-wide border-t border-brand-red shadow-inner">
          <a href="#menu" className="hover:text-brand-yellow flex flex-col items-center gap-1">
            <i className="fa-solid fa-utensils"></i> Menu
          </a>
          <a href="#about" className="hover:text-brand-yellow flex flex-col items-center gap-1">
            <i className="fa-solid fa-info-circle"></i> About
          </a>
          <a href="#contact" className="hover:text-brand-yellow flex flex-col items-center gap-1">
            <i className="fa-solid fa-address-book"></i> Contact
          </a>
      </div>
    </nav>
  );
};

export default Navbar;