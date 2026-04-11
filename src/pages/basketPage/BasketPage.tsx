import { useCartStore } from '../../store/UseCardStore';
import { Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-react';
import Button from '../../components/button/Button';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';

const BasketPage = () => {
  const { cart, removeFromCart, updateQuantity } = useCartStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity), 0);
  const discountAmount = subtotal * 0.2;
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal - discountAmount + deliveryFee;

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 italic">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 border border-black/10 rounded-[20px] p-5 space-y-6">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={item.cartItemId} className="flex gap-4 border-b border-black/10 pb-6 last:border-0 last:pb-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-[#F0EEED] rounded-[15px] p-2 shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg md:text-xl uppercase truncate max-w-[200px] md:max-w-md">{item.title}</h3>
                        <p className="text-sm text-black/60">Size: <span className="text-black">{item.selectedSize}</span></p>
                        <div className="flex items-center gap-2 text-sm text-black/60">
                          Color: <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: item.selectedColor }}></span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.cartItemId)} className="text-red-500 hover:scale-110 transition-all">
                        <Trash2 size={22} />
                      </button>
                    </div>

                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-bold">${item.price}</span>
                      <div className="flex items-center bg-[#F0EEED] px-4 py-2 rounded-full gap-5">
                        <button onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}><Minus size={18} /></button>
                        <span className="font-bold text-base">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}><Plus size={18} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 mb-6 italic text-lg">Your cart is empty.</p>
                <Link to="/"><Button variant="outline">Back to Shop</Button></Link>
              </div>
            )}
          </div>

          <div className="border border-black/10 rounded-[20px] p-6 h-fit space-y-6">
            <h2 className="text-2xl font-bold">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-black/60"><span>Subtotal</span><span className="text-black font-bold">${subtotal}</span></div>
              <div className="flex justify-between text-black/60"><span>Discount (-20%)</span><span className="text-red-500 font-bold">-${discountAmount}</span></div>
              <div className="flex justify-between text-black/60 border-b border-black/10 pb-4"><span>Delivery Fee</span><span className="text-black font-bold">${deliveryFee}</span></div>
              <div className="flex justify-between text-xl font-bold"><span>Total</span><span className="text-2xl">${total}</span></div>
            </div>
            <div className="flex gap-3">
              <div className="flex-1 bg-[#F0EEED] rounded-full px-4 py-3 flex items-center gap-2">
                <Tag size={20} className="text-black/40" />
                <input type="text" placeholder="Add promo code" className="bg-transparent outline-none w-full text-sm" />
              </div>
              <Button className="py-3 px-8 text-sm">Apply</Button>
            </div>
            <Button className="w-full flex items-center justify-center gap-2 py-4">
              Go to Checkout <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BasketPage;