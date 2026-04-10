import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCartStore } from '../../store/UseCardStore';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api';
import type { Product } from '../../types/Product';
import { Star, Plus, Minus, Check } from 'lucide-react';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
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
      if (found) setProduct(found);
    }
  }, [id, products]);

  if (!product) return <div className="p-10 text-center font-medium">Yükleniyor...</div>;

  const discount = product.oldPrice 
    ? Math.round(((Number(product.oldPrice) - product.price) / Number(product.oldPrice)) * 100) 
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-3 overflow-x-auto shrink-0">
            {[1, 2, 3].map((_, i) => (
              <div 
                key={i} 
                className="min-w-[80px] h-20 md:w-24 md:h-24 bg-[#F0EEED] rounded-[15px] overflow-hidden cursor-pointer border hover:border-black transition-all p-2"
              >
                <img src={product.image} alt="thumb" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
          
          <div className="bg-[#F0EEED] rounded-[20px] flex-1 flex items-center justify-center p-10 min-h-[350px] md:min-h-[450px]">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-w-[80%] h-auto object-contain" 
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                  className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 font-medium">{product.rating}/5</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">${product.price}</span>
            {product.oldPrice && (
              <>
                <span className="text-2xl font-bold text-gray-400 line-through">${product.oldPrice}</span>
                <span className="bg-red-50 text-red-500 font-bold px-2 py-0.5 rounded-full text-[10px]">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-xs md:text-sm text-gray-500 border-b pb-4 leading-relaxed max-w-lg">
            {product.description}
          </p>

          <ColorPicker selectedColor={selectedColor} onSelect={setSelectedColor} />
          <SizePicker selectedSize={selectedSize} onSelect={setSelectedSize} />

          <div className="flex gap-3 pt-2">
            <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
            <button 
              onClick={() => addToCart(product, quantity)}
              className="flex-1 bg-black text-white rounded-full font-bold py-3 text-sm hover:bg-gray-800 transition-all active:scale-[0.98] shadow-md"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


const ColorPicker = ({ selectedColor, onSelect }: any) => (
  <div className="flex flex-col gap-2 border-b pb-4">
    <span className="text-xs text-gray-600 font-semibold">Select Colors</span>
    <div className="flex gap-2">
      {['#4F4631', '#314F4A', '#31344F'].map((color) => (
        <button
          key={color}
          onClick={() => onSelect(color)}
          className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all"
          style={{ backgroundColor: color, borderColor: selectedColor === color ? 'black' : 'transparent' }}
        >
          {selectedColor === color && <Check size={14} className="text-white" />}
        </button>
      ))}
    </div>
  </div>
);

const SizePicker = ({ selectedSize, onSelect }: any) => (
  <div className="flex flex-col gap-2 border-b pb-4">
    <span className="text-xs text-gray-600 font-semibold">Choose Size</span>
    <div className="flex gap-2 flex-wrap">
      {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
        <button
          key={size}
          onClick={() => onSelect(size)}
          className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
            selectedSize === size ? 'bg-black text-white' : 'bg-[#F0EEED] text-gray-600 hover:bg-gray-200'
          }`}
        >
          {size}
        </button>
      ))}
    </div>
  </div>
);

const QuantitySelector = ({ quantity, setQuantity }: any) => (
  <div className="flex items-center bg-[#F0EEED] px-4 py-2 rounded-full gap-6">
    <button 
      onClick={() => setQuantity(Math.max(1, quantity - 1))} 
      className="text-gray-600 hover:text-black transition-colors"
    >
      <Minus size={18} />
    </button>
    <span className="font-bold text-sm w-4 text-center">{quantity}</span>
    <button 
      onClick={() => setQuantity(quantity + 1)} 
      className="text-gray-600 hover:text-black transition-colors"
    >
      <Plus size={18} />
    </button>
  </div>
);

export default ProductPage;