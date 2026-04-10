import type { Product } from '../../types/Product';
import { useCartStore } from '../../store/UseCardStore';
import { useNavigate } from 'react-router-dom'; 

interface Props {
  product: Product;
}

const ProductCom = ({ product }: Props) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate(); 

  const discount = product.oldPrice 
    ? Math.round(((Number(product.oldPrice) - product.price) / Number(product.oldPrice)) * 100) 
    : null;

  const handleDetailNavigation = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <div 
      onClick={handleDetailNavigation}
      className="flex flex-col gap-3 group cursor-pointer"
    >
      <div className="bg-[#F0EEED] rounded-[20px] overflow-hidden aspect-square flex items-center justify-center p-4 relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-black text-white text-[10px] px-3 py-1 rounded-full uppercase">
            Yeni
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-lg line-clamp-1 uppercase">{product.title}</h3>
        
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}>
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">{product.rating}/5</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xl font-bold">${product.price}</span>
          {product.oldPrice && (
            <>
              <span className="text-xl font-bold text-gray-400 line-through">${product.oldPrice}</span>
              {discount && (
                <span className="bg-red-100 text-red-500 text-[10px] font-bold px-2 py-1 rounded-full">
                  -{discount}%
                </span>
              )}
            </>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="mt-2 w-full bg-black text-white py-2 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          Sepete Ekle
        </button>
      </div>
    </div>
  );
};

export default ProductCom;