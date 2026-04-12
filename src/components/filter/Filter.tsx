import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  SlidersHorizontal, 
  ChevronUp, 
  Check 
} from 'lucide-react';
import Button from '../../components/button/Button';

interface FilterProps {
  categoryName: string | undefined;
  productTypes: string[];
  priceRange: { min: number; max: number };
  setPriceRange: React.Dispatch<React.SetStateAction<{ min: number; max: number }>>;
  selectedColor: string | null;
  setSelectedColor: (color: string | null) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  selectedType: string | null;
  setSelectedType: (type: string | null) => void;
}

const Filter = ({
  categoryName,
  productTypes,
  priceRange,
  setPriceRange,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
  selectedType,
  setSelectedType
}: FilterProps) => {
  return (
    <aside className="hidden md:block w-72 shrink-0 border border-black/10 rounded-[20px] p-6 h-fit bg-white">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/10">
        <h2 className="text-xl font-bold">Filters</h2>
        <SlidersHorizontal size={20} className="text-black/60" />
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          {productTypes.length > 0 ? (
            productTypes.map((type) => (
              <div
                key={type}
                onClick={() => setSelectedType(type === selectedType ? null : type)}
                className={`flex items-center justify-between py-1 cursor-pointer group transition-colors ${
                  selectedType === type ? "text-black font-bold" : "text-black/60 hover:text-black"
                }`}
              >
                <span className="text-base capitalize">{type}</span>
                <ChevronRight size={16} className={selectedType === type ? "text-black" : "text-black/20"} />
              </div>
            ))
          ) : (
            <span className="text-xs text-gray-400 italic">No sub-types found</span>
          )}
        </div>

        <div className="border-t border-black/10 pt-6">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Price</span>
            <ChevronUp size={20} />
          </div>
          <div className="relative w-full h-6 flex items-center">
            <div className="absolute w-full h-1 bg-[#F0F0F0] rounded-full"></div>
            <div
              className="absolute h-1 bg-black rounded-full z-10"
              style={{
                left: `${(priceRange.min / 500) * 100}%`,
                right: `${100 - (priceRange.max / 500) * 100}%`,
              }}
            ></div>
            <div className="relative w-full h-1 flex items-center">
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: Math.min(Number(e.target.value), priceRange.max - 20) }))}
                className="absolute w-full pointer-events-none appearance-none bg-transparent z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
              />
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: Math.max(Number(e.target.value), priceRange.min + 20) }))}
                className="absolute w-full pointer-events-none appearance-none bg-transparent z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
              />
            </div>
          </div>
          <div className="relative w-full h-6 mt-2 text-sm font-medium text-center">
             <span className="absolute -translate-x-1/2" style={{ left: `${(priceRange.min / 500) * 100}%` }}>${priceRange.min}</span>
             <span className="absolute -translate-x-1/2" style={{ left: `${(priceRange.max / 500) * 100}%` }}>${priceRange.max}</span>
          </div>
        </div>

        <div className="border-t border-black/10 pt-6">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Colors</span>
            <ChevronUp size={20} />
          </div>
          <div className="grid grid-cols-5 gap-3">
            {['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#0047FF', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'].map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-9 h-9 rounded-full border border-black/10 flex items-center justify-center transition-all ${selectedColor === color ? 'ring-1 ring-black ring-offset-2' : ''}`}
                style={{ backgroundColor: color }}
              >
                {selectedColor === color && <Check size={14} className={color === '#FFFFFF' || color === '#F5DD06' ? 'text-black' : 'text-white'} />}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-black/10 pt-6">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Size</span>
            <ChevronUp size={20} />
          </div>
          <div className="flex flex-wrap gap-2">
            {['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${selectedSize === size ? 'bg-black text-white' : 'bg-[#F0EEED] text-black/60 hover:bg-black/20'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-black/10 pt-6">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Dress Style</span>
            <ChevronUp size={20} />
          </div>
          <div className="space-y-2">
            {['Casual', 'Formal', 'Party', 'Gym'].map((item) => (
              <Link
                key={item}
                to={`/category/${item.toLowerCase()}`}
                onClick={() => setSelectedType(null)}
                className="flex items-center justify-between py-1 text-black/60 hover:text-black cursor-pointer group transition-colors"
              >
                <span className={categoryName?.toLowerCase() === item.toLowerCase() ? "text-black font-bold" : "text-base"}>{item}</span>
                <ChevronRight size={16} className="text-black/40" />
              </Link>
            ))}
          </div>
        </div>

        <Button variant="primary" className="w-full mt-4 rounded-full py-4 font-bold text-base bg-black text-white hover:bg-black/90 transition-all">
          Apply Filter
        </Button>
      </div>
    </aside>
  );
};

export default Filter;