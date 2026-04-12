import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Product } from '../../types/Product';

interface ProductSectionProps {
  title: string;
  products: Product[];
  showViewAll?: boolean;
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, products, showViewAll = false }) => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-black text-center uppercase tracking-tighter mb-10">
          {title}
        </h2>
        <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide">
          {products.map((product) => (
            <Link 
              to={`/product/${product._id}`} 
              key={product._id} 
              className="group flex flex-col gap-3 min-w-[200px] md:min-w-full snap-start"
            >
              <div className="bg-[#F0EEED] rounded-[20px] aspect-square flex items-center justify-center p-6 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-bold text-sm md:text-base truncate">{product.title}</h3>
                
                <div className="flex items-center gap-2">
                  <div className="flex text-[#FFC633]">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                        className={i < Math.floor(product.rating) ? "" : "text-gray-200"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-black/60">{product.rating}/5</span>
                </div>

                <div className="flex items-center gap-2 font-bold">
                  <span className="text-lg md:text-xl">${product.price}</span>
                  {product.oldPrice && (
                    <span className="text-gray-400 line-through decoration-1">${product.oldPrice}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {showViewAll && (
          <div className="flex justify-center mt-12">
            <button className="w-full md:w-auto px-14 py-3 border border-black/10 rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all duration-300">
              View All
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;