import React, { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { PRODUCTS, CONTACT_INFO } from './constants';
import { Product, CartItem, WeightOption } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product: Product, weight: WeightOption) => {
    let price = product.pricePerKg;
    if (weight === '250g') price *= 0.25;
    if (weight === '500g') price *= 0.5;
    
    const newItem: CartItem = {
      ...product,
      uniqueId: `${product.id}-${weight}-${Date.now()}`,
      selectedWeight: weight,
      calculatedPrice: price
    };

    setCartItems(prev => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const removeFromCart = (uniqueId: string) => {
    setCartItems(prev => prev.filter(item => item.uniqueId !== uniqueId));
  };

  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col font-sans bg-amber-50 text-gray-800">
        <Navbar cartCount={cartItems.length} toggleCart={() => setIsCartOpen(true)} />
        
        <main className="flex-grow">
          <Hero />

          {/* About Us Section */}
          <section id="about" className="py-16 bg-white">
            <div className="container mx-auto px-4 text-center">
              <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2 block">Our Story</span>
              <h2 className="text-4xl font-serif font-black text-brand-maroon mb-6">Authentic & Homemade</h2>
              <div className="w-24 h-1 bg-brand-yellow mx-auto mb-8"></div>
              <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
                Welcome to <span className="text-brand-red font-bold">Teja Pickles, Homefoods & Sweets</span>. 
                We bring you the nostalgic taste of South Indian grandmother's recipes. 
                Located in Machilipatnam, we specialize in premium quality Non-Veg & Veg Pickles, 
                traditional Sweets, and spicy Hot Items. Every jar is packed with love, hygiene, and the finest ingredients.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="p-6 bg-amber-50 rounded-lg border border-brand-yellow/20">
                  <i className="fa-solid fa-leaf text-4xl text-green-600 mb-4"></i>
                  <h3 className="font-bold text-xl mb-2">100% Natural</h3>
                  <p className="text-sm text-gray-500">No artificial preservatives. Just pure ingredients.</p>
                </div>
                <div className="p-6 bg-amber-50 rounded-lg border border-brand-yellow/20">
                  <i className="fa-solid fa-pepper-hot text-4xl text-brand-red mb-4"></i>
                  <h3 className="font-bold text-xl mb-2">Authentic Spicy</h3>
                  <p className="text-sm text-gray-500">Traditional Andhra spice levels tailored for taste.</p>
                </div>
                <div className="p-6 bg-amber-50 rounded-lg border border-brand-yellow/20">
                  <i className="fa-solid fa-truck-fast text-4xl text-blue-600 mb-4"></i>
                  <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
                  <p className="text-sm text-gray-500">We ship safely to your location with care.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Search Bar */}
          <div id="menu" className="bg-brand-red py-8 shadow-inner">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto relative">
                <input 
                  type="text" 
                  placeholder="Search for pickles, sweets..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-yellow"
                />
                <i className="fa-solid fa-search absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"></i>
              </div>
            </div>
          </div>

          {/* Product Listing */}
          <div className="container mx-auto px-4 py-12">
            {categories.map(category => {
              const categoryProducts = filteredProducts.filter(p => p.category === category);
              if (categoryProducts.length === 0) return null;

              return (
                <div key={category} className="mb-16">
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-3xl font-serif font-black text-brand-maroon">{category}</h2>
                    <div className="flex-grow h-px bg-gray-200"></div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {categoryProducts.map(product => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onAddToCart={addToCart} 
                      />
                    ))}
                  </div>
                </div>
              );
            })}
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                <p className="text-2xl mb-2">No products found matching "{searchTerm}"</p>
                <button onClick={() => setSearchTerm('')} className="text-brand-red underline">Clear Search</button>
              </div>
            )}
          </div>

          {/* Testimonials */}
          <section className="bg-brand-cream py-16 border-t border-brand-yellow/30">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-serif font-black text-brand-maroon mb-12">Customer Love</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: "Lakshmi K.", text: "The Gongura Chicken pickle is absolute heaven! Reminds me of my hometown." },
                  { name: "Ravi Teja", text: "Ordered Sunnundalu for Sankrathi. The quality and ghee aroma are top-notch." },
                  { name: "Priya S.", text: "Packaging was excellent and delivery was on time to Bangalore. Will order again!" }
                ].map((t, i) => (
                  <div key={i} className="bg-white p-8 rounded-xl shadow-lg relative">
                    <i className="fa-solid fa-quote-left text-4xl text-brand-yellow/30 absolute top-4 left-4"></i>
                    <p className="text-gray-600 italic mb-6 z-10 relative">"{t.text}"</p>
                    <div className="font-bold text-brand-red">- {t.name}</div>
                    <div className="text-brand-gold text-xs mt-2">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Delivery Information Banner */}
          <section className="bg-brand-maroon text-white py-12">
            <div className="container mx-auto px-4 text-center">
              <i className="fa-solid fa-box-open text-5xl mb-4 text-brand-yellow"></i>
              <h2 className="text-2xl font-bold mb-2">Delivery Information</h2>
              <p className="max-w-2xl mx-auto opacity-90">
                We ship across India. Standard delivery takes 3-5 business days. 
                Shipping charges may vary based on location and weight. 
                Freshly packed after you order!
              </p>
            </div>
          </section>

        </main>

        <Footer />

        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems} 
          onRemove={removeFromCart} 
        />
        
        {/* Floating WhatsApp Button */}
        <a 
          href={`https://wa.me/${CONTACT_INFO.phone.replace('+', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-40 hover:scale-110 transition-transform flex items-center justify-center"
        >
          <i className="fa-brands fa-whatsapp text-3xl"></i>
        </a>
      </div>
    </HashRouter>
  );
}

export default App;
