import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCartStore } from '../../store/UseCardStore';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api';
import type { Product } from '../../types/Product';
import { Star, Plus, Minus, Check, ChevronRight } from 'lucide-react';
import CustomerReviews from '../../components/customerReviews/CustomerReviews';
import ProductSection from '../../components/productSection/ProductSection';
import Footer from '../../components/footer/Footer';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);

  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [selectedColor, setSelectedColor] = useState('#4F4631');

  useEffect(() => {
    if (products && id) {
      const found = products.find((p: Product) => String(p._id) === id);
      if (found) {
        setProduct(found);
        window.scrollTo(0, 0);
      }
    }
  }, [id, products]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity, selectedSize, selectedColor); 
      navigate('/basket'); 
    }
  };

  const relatedProducts = products
    ? products
        .filter((p: Product) => p.category === product?.category && String(p._id) !== id)
        .slice(0, 4)
    : [];

  if (!product) return <div className="p-20 text-center font-medium">Yükleniyor...</div>;

  const discount = product.oldPrice 
    ? Math.round(((Number(product.oldPrice) - product.price) / Number(product.oldPrice)) * 100) 
    : null;

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap no-scrollbar border-t border-black/5 pt-4">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={14} className="shrink-0" />
          <Link to="/shop" className="hover:text-black transition-colors">Shop</Link>
          <ChevronRight size={14} className="shrink-0" />
          <Link to={`/category/${product.category}`} className="hover:text-black transition-colors capitalize">{product.category}</Link>
          <ChevronRight size={14} className="shrink-0" />
          <span className="text-black font-medium truncate">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start mb-20">
          <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-3 overflow-x-auto shrink-0 no-scrollbar">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="min-w-[80px] h-20 md:w-32 md:h-32 bg-[#F0EEED] rounded-[20px] overflow-hidden cursor-pointer border border-transparent hover:border-black transition-all p-2">
                  <img src={product.image} alt="thumb" className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
            <div className="bg-[#F0EEED] rounded-[20px] flex-1 flex items-center justify-center p-6 min-h-[350px] md:h-[545px]">
              <img src={product.image} alt={product.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-[0.9]">{product.title}</h1>
            <div className="flex items-center gap-3">
              <div className="flex text-[#FFC633] gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "" : "text-gray-200"} />
                ))}
              </div>
              <span className="text-sm text-black font-medium">{product.rating}/<span className="text-gray-400">5</span></span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-black">${product.price}</span>
              {product.oldPrice && (
                <>
                  <span className="text-3xl font-bold text-gray-300 line-through">${product.oldPrice}</span>
                  <span className="bg-[#FF3333]/10 text-[#FF3333] font-bold px-3 py-1 rounded-full text-xs">-{discount}%</span>
                </>
              )}
            </div>
            <p className="text-sm md:text-base text-black/60 border-b border-black/10 pb-2 leading-relaxed">{product.description}</p>

            <ColorPicker selectedColor={selectedColor} onSelect={setSelectedColor} />
            <SizePicker selectedSize={selectedSize} onSelect={setSelectedSize} />

            <div className="flex gap-4 pt-4">
              <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
              <button onClick={handleAddToCart} className="flex-1 bg-black text-white rounded-full py-4 text-base font-medium hover:bg-black/90 transition-all active:scale-[0.98]">
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16"><CustomerReviews view="grid" /></div>
        <div><ProductSection title="You Might Also Like" products={relatedProducts} showViewAll={false} /></div>
      </div>
      <Footer/>
    </div>
  );
};

const ColorPicker = ({ selectedColor, onSelect }: any) => (
  <div className="flex flex-col gap-3 border-b border-black/10 pb-3">
    <span className="text-base text-black/60">Select Colors</span>
    <div className="flex gap-3">
      {['#4F4631', '#314F4A', '#31344F'].map((color) => (
        <button key={color} onClick={() => onSelect(color)} className={`w-7 h-7 rounded-full flex items-center justify-center transition-all border-2 ${selectedColor === color ? 'border-black' : 'border-transparent'}`} style={{ backgroundColor: color }}>
          {selectedColor === color && <Check size={16} className="text-white" />}
        </button>
      ))}
    </div>
  </div>
);

const SizePicker = ({ selectedSize, onSelect }: any) => (
  <div className="flex flex-col gap-3 border-b border-black/10 pb-6">
    <span className="text-base text-black/60">Choose Size</span>
    <div className="flex gap-2 flex-wrap">
      {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
        <button key={size} onClick={() => onSelect(size)} className={`px-5 py-2 rounded-full text-sm md:text-base font-medium transition-all ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0EEED] text-black/60 hover:bg-black/10'}`}>
          {size}
        </button>
      ))}
    </div>
  </div>
);

const QuantitySelector = ({ quantity, setQuantity }: any) => (
  <div className="flex items-center bg-[#F0EEED] px-6 py-4 rounded-full gap-8">
    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-black"><Minus size={20} /></button>
    <span className="font-bold text-base min-w-[20px] text-center">{quantity}</span>
    <button onClick={() => setQuantity(quantity + 1)} className="text-black"><Plus size={20} /></button>
  </div>
);

export default ProductPage;