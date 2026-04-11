import { useParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api';
import type { Product } from '../../types/Product';

import { 
  ChevronRight, 
  SlidersHorizontal, 
  ChevronUp, 
  ChevronDown, 
  Check 
} from 'lucide-react';

import ProductCard from '../../components/productCom/ProductCom'; 
import Footer from '../../components/footer/Footer';
import Button from '../../components/button/Button';

const CategoryPage = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  
  const [priceRange, setPriceRange] = useState(200);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState('Large');

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    return products.filter((p) => {
      const matchCategory = p.type.toLowerCase() === categoryName?.toLowerCase();
      const matchPrice = p.price <= priceRange;
      return matchCategory && matchPrice;
    });
  }, [products, categoryName, priceRange]);



  if (isLoading) return <div className="p-20 text-center font-medium italic">Loading products...</div>;

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
      
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 border-t border-black/5 pt-4">
        <span className="hover:text-black cursor-pointer">Home</span>
        <ChevronRight size={14} />
        <span className="text-black font-medium capitalize">{categoryName}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        
        <aside className="hidden md:block w-72 shrink-0 border border-black/10 rounded-[20px] p-6 h-fit">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Filters</h2>
            <SlidersHorizontal size={20} className="text-black/60" />
          </div>

          <div className="space-y-6">
            <div className="border-t border-black/10 pt-6">
              {['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'].map((item) => (
                <div key={item} className="flex items-center justify-between py-2 text-black/60 hover:text-black cursor-pointer group">
                  <span className={categoryName?.toLowerCase() === item.toLowerCase() ? "text-black font-medium" : ""}>{item}</span>
                  <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>

            <div className="border-t border-black/10 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold">Price</span>
                <ChevronUp size={20} />
              </div>
              <input 
                type="range" 
                min="0" 
                max="500" 
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-black h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" 
              />
              <div className="flex justify-between mt-2 text-sm font-medium">
                <span>$0</span>
                <span>${priceRange}</span>
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold">Colors</span>
                <ChevronUp size={20} />
              </div>
              <div className="grid grid-cols-5 gap-3">
                {['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-full border border-black/10 flex items-center justify-center transition-all ${selectedColor === color ? 'ring-2 ring-black ring-offset-2' : ''}`}
                    style={{ backgroundColor: color }}
                  >
                    {selectedColor === color && <Check size={14} className={color === '#FFFFFF' ? 'text-black' : 'text-white'} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold">Size</span>
                <ChevronUp size={20} />
              </div>
              <div className="flex flex-wrap gap-2">
                {['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0EEED] text-black/60 hover:bg-black/10'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <Button variant="primary" className="w-full mt-4">
              Apply Filter
            </Button>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-black uppercase tracking-tighter italic">{categoryName}</h1>
            <div className="text-black/60 text-sm flex items-center gap-2">
              Showing {filteredProducts.length} Products 
              <span className="hidden md:inline">| Sort by: <span className="text-black font-bold cursor-pointer">Most Popular <ChevronDown size={14} className="inline" /></span></span>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
              {filteredProducts.map((product) => (
                <div key={product._id} className="group relative">
                   <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-gray-500 text-lg font-medium italic">No products found in this category.</p>
            </div>
          )}
          <div className="mt-16 pt-8 border-t border-black/10 flex items-center justify-between">
            <Button variant="outline" className="px-4 py-2 rounded-lg text-sm">
              Previous
            </Button>

            <div className="flex items-center gap-1">
              {[1, 2, 3, '...', 8, 9, 10].map((num, i) => (
                <button 
                  key={i} 
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${num === 1 ? 'bg-black/5 text-black' : 'text-black/50 hover:bg-gray-50'}`}
                >
                  {num}
                </button>
              ))}
            </div>

            <Button variant="outline" className="px-4 py-2 rounded-lg text-sm">
              Next
            </Button>
          </div>
        </main>
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default CategoryPage;