import React from 'react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-maroon text-brand-cream border-t-8 border-brand-yellow">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-3xl font-black text-brand-yellow mb-4">TEJA PICKLES</h3>
            <p className="opacity-80 mb-6">
              Authentic South Indian flavors made with love and traditional recipes. 
              We bring the taste of home to your doorstep.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <a href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" className="bg-brand-yellow text-brand-maroon w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <i className="fa-brands fa-youtube text-xl"></i>
              </a>
              <a href={`https://instagram.com/${CONTACT_INFO.instagram}`} target="_blank" rel="noopener noreferrer" className="bg-brand-yellow text-brand-maroon w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <i className="fa-brands fa-instagram text-xl"></i>
              </a>
              <a href={`https://wa.me/${CONTACT_INFO.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="bg-brand-yellow text-brand-maroon w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                <i className="fa-brands fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links / Info */}
          <div className="text-center">
            <h4 className="text-xl font-bold mb-4 text-brand-yellow">Information</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#about" className="hover:text-brand-yellow">About Us</a></li>
              <li>Delivery Information</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Customer Testimonials</li>
            </ul>
          </div>

          {/* Address */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-bold mb-4 text-brand-yellow">Contact Us</h4>
            <div className="flex flex-col items-center md:items-end gap-2">
              <p className="flex items-center gap-2">
                <span className="text-brand-yellow"><i className="fa-solid fa-location-dot"></i></span>
                {CONTACT_INFO.address}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-brand-yellow"><i className="fa-solid fa-phone"></i></span>
                {CONTACT_INFO.displayPhone}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-brand-yellow"><i className="fa-brands fa-instagram"></i></span>
                @{CONTACT_INFO.instagram}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-yellow/30 mt-12 pt-8 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Teja Pickles, Homefoods & Sweets. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
