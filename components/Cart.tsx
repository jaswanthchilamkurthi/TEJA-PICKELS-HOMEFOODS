import React from 'react';
import { CartItem } from '../types';
import { CONTACT_INFO } from '../constants';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (uniqueId: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.calculatedPrice, 0);

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;

    let message = `*Order from Website*\n\n`;
    items.forEach(item => {
      message += `• ${item.name} (${item.selectedWeight}) - ₹${item.calculatedPrice}\n`;
    });
    message += `\n*Total Amount: ₹${total}*\n\n`;
    message += `Please confirm my order.`;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${CONTACT_INFO.phone.replace('+', '')}?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Cart Panel */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="bg-brand-red p-4 flex justify-between items-center text-white shadow-md">
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-shopping-bag"></i> Your Cart
          </h2>
          <button onClick={onClose} className="hover:bg-white/20 rounded-full p-2 transition-colors">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <i className="fa-solid fa-basket-shopping text-6xl mb-4 text-brand-yellow"></i>
              <p className="text-lg font-medium">Your cart is empty</p>
              <button onClick={onClose} className="mt-4 text-brand-red font-bold hover:underline">Start Shopping</button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.uniqueId} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.selectedWeight} • ₹{item.pricePerKg}/kg</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-brand-maroon">₹{item.calculatedPrice}</p>
                    <button 
                      onClick={() => onRemove(item.uniqueId)} 
                      className="text-xs text-red-500 hover:text-red-700 mt-1 flex items-center justify-end gap-1"
                    >
                      <i className="fa-solid fa-trash"></i> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex justify-between items-center mb-4 text-xl font-bold">
              <span>Total:</span>
              <span className="text-brand-red">₹{total}</span>
            </div>
            <button 
              onClick={handleWhatsAppOrder}
              className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-3 px-4 rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
              Order via WhatsApp
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
              You will be redirected to WhatsApp to send your order.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
