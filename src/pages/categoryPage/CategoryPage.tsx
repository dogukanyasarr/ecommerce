import { useParams, Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api';
import type { Product } from '../../types/Product';
import { ChevronRight, ChevronDown, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard from '../../components/productCom/ProductCom';
import Footer from '../../components/footer/Footer';
import Filter from '../../components/filter/Filter';

const CategoryPage = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  const [priceRange, setPriceRange] = useState({ min: 50, max: 200 });
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const productTypes = useMemo(() => {
    if (!products) return [];
    const types = products
      .filter((p) => p.category.toLowerCase() === categoryName?.toLowerCase())
      .map((p) => p.type)
      .filter(Boolean);
    return Array.from(new Set(types));
  }, [products, categoryName]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => {
      const matchCategory = p.category.toLowerCase() === categoryName?.toLowerCase();
      const matchPrice = p.price >= priceRange.min && p.price <= priceRange.max;
      const matchType = selectedType 
        ? p.type.toLowerCase() === selectedType.toLowerCase() 
        : true;

      return matchCategory && matchPrice && matchType;
    });
  }, [products, categoryName, priceRange, selectedType]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-pulse text-xl font-medium italic text-black/40">
          Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-10">
        <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="transition-colors hover:text-black">Home</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-black capitalize">{categoryName}</span>
        </nav>

        <div className="flex flex-col gap-20 md:flex-row">
          <aside className={`fixed inset-0 z-50 bg-white p-6 transition-transform duration-300 md:static md:z-0 md:block md:w-64 md:translate-x-0 md:p-0 ${isFilterOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
            <div className="flex items-center justify-between mb-6 md:hidden">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} className="text-2xl">&times;</button>
            </div>
            <Filter
              categoryName={categoryName}
              productTypes={productTypes}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />
          </aside>

          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black">
                {categoryName}
              </h1>
              <div className="flex items-center gap-3">
                <span className="hidden text-sm text-black/60 md:block">
                  Showing 1-10 of 100 Products
                </span>
                <button 
                  onClick={() => setIsFilterOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0F0F0] md:hidden"
                >
                  <SlidersHorizontal size={18} />
                </button>
                <div className="hidden items-center gap-1 text-sm md:flex">
                  <span className="text-black/60">Sort by:</span>
                  <button className="flex items-center gap-1 font-bold">
                    Most Popular <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="text-lg font-medium italic text-gray-400">
                  No products found.
                </p>
              </div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-black/10 pt-6">
              <button className="flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2 text-sm font-bold transition-colors hover:bg-gray-50">
                <ArrowLeft size={16} /> Previous
              </button>
              
              <div className="flex items-center gap-1 overflow-x-auto">
                {[1, 2, 3, '...', 8, 9, 10].map((num, i) => (
                  <button
                    key={i}
                    className={`h-8 w-8 md:h-9 md:w-9 rounded-lg text-sm font-bold transition-all ${
                      num === 1 
                        ? 'bg-black/5 text-black' 
                        : 'text-black/40 hover:text-black'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button className="flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2 text-sm font-bold transition-colors hover:bg-gray-50">
                Next <ArrowRight size={16} />
              </button>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPage;