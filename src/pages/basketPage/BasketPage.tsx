import { useCartStore } from '../../store/UseCardStore';
import { Trash2, Plus, Minus, Tag, ArrowRight, ChevronRight, ShoppingBag } from 'lucide-react';
import Button from '../../components/button/Button';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';

const BasketPage = () => {
  const { cart, removeFromCart, updateQuantity } = useCartStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity), 0);
  const discountAmount = Math.round(subtotal * 0.2);
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal - discountAmount + deliveryFee;

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 border-t border-black/5 pt-4">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={14} className="shrink-0" />
          <span className="text-black font-medium">Cart</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6 md:mb-10">Your Cart</h1>

        {cart.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-5">
            <div className="flex-1 border border-black/10 rounded-[20px] p-4 md:p-6 space-y-6">
              {cart.map((item, index) => (
                <div key={item.cartItemId} className={`flex gap-4 ${index !== cart.length - 1 ? 'border-b border-black/10 pb-6' : ''}`}>
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-[#F0EEED] rounded-[15px] p-2 shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-base md:text-xl truncate max-w-[150px] md:max-w-md">{item.title}</h3>
                        <p className="text-xs md:text-sm text-black/60 mt-1">Size: <span className="text-black/80">{item.selectedSize}</span></p>
                        <div className="flex items-center gap-2 text-xs md:text-sm text-black/60">
                          Color: <span className="w-3 h-3 rounded-full border border-black/5" style={{ backgroundColor: item.selectedColor }}></span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.cartItemId)} 
                        className="text-[#FF3333] p-1 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    <div className="flex justify-between items-end mt-2">
                      <span className="text-xl md:text-2xl font-bold">${item.price}</span>
                      <div className="flex items-center bg-[#F0EEED] px-4 py-2 rounded-full gap-4 md:gap-6">
                        <button 
                           onClick={() => updateQuantity(item.cartItemId, Math.max(1, item.quantity - 1))}
                           className="hover:scale-125 transition-transform"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="font-medium text-sm md:text-base">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="hover:scale-125 transition-transform"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full lg:w-[400px] border border-black/10 rounded-[20px] p-5 md:p-6 h-fit space-y-6">
              <h2 className="text-xl md:text-2xl font-bold">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-black/60">
                  <span className="text-lg">Subtotal</span>
                  <span className="text-black font-bold text-lg">${subtotal}</span>
                </div>
                <div className="flex justify-between text-black/60">
                  <span className="text-lg">Discount (-20%)</span>
                  <span className="text-[#FF3333] font-bold text-lg">-${discountAmount}</span>
                </div>
                <div className="flex justify-between text-black/60">
                  <span className="text-lg">Delivery Fee</span>
                  <span className="text-black font-bold text-lg">${deliveryFee}</span>
                </div>
                <div className="flex justify-between text-black pt-4 border-t border-black/10">
                  <span className="text-lg md:text-xl font-medium">Total</span>
                  <span className="text-xl md:text-2xl font-bold">${total}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 bg-[#F0EEED] rounded-full px-4 py-3 flex items-center gap-2">
                  <Tag size={20} className="text-black/40 shrink-0" />
                  <input 
                    type="text" 
                    placeholder="Add promo code" 
                    className="bg-transparent outline-none w-full text-sm md:text-base" 
                  />
                </div>
                <button className="bg-black text-white px-6 md:px-8 py-3 rounded-full font-medium hover:bg-black/90 transition-all">
                  Apply
                </button>
              </div>

              <button className="w-full bg-black text-white flex items-center justify-center gap-2 py-4 rounded-full font-medium hover:bg-black/90 transition-all active:scale-[0.98]">
                Go to Checkout <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between min-h-[45vh] p-8 md:p-12 border border-dashed border-black/10 rounded-[30px] bg-gray-50/30">
            <div className="flex flex-col gap-4">
              <div className="w-16 h-16 bg-[#F0EEED] rounded-2xl flex items-center justify-center">
                <ShoppingBag size={32} className="text-black/40" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-black">Your cart is empty</h2>
                <p className="text-black/50 text-base md:text-lg mt-2 max-w-sm">
                  It looks like you haven't added anything to your cart yet. 
                  Explore our latest collections to find your style.
                </p>
              </div>
            </div>

            <div className="self-end mt-8">
              <Link to="/">
                <Button 
                  className="group flex items-center gap-3 px-10 py-4 bg-black text-white rounded-full font-bold hover:bg-black/90 transition-all shadow-lg hover:shadow-black/20"
                >
                  Back to Shop
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BasketPage;