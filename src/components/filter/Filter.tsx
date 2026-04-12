import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  SlidersHorizontal, 
  ChevronUp, 
  Check,
  X 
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
  onClose?: () => void; // Mobil için kapatma fonksiyonu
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
  setSelectedType,
  onClose
}: FilterProps) => {
  return (
    <aside className="w-full md:w-72 shrink-0 border border-black/10 rounded-[20px] p-6 h-fit bg-white">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/10">
        <h2 className="text-xl font-bold text-black">Filters</h2>
        <div className="flex items-center gap-2">
            <button onClick={onClose} className="md:hidden">
                <X size={20} className="text-black/60" />
            </button>
            <SlidersHorizontal size={20} className="hidden md:block text-black/60" />
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-3 pb-6 border-b border-black/10">
          {productTypes.length > 0 ? (
            productTypes.map((type) => (
              <div
                key={type}
                onClick={() => setSelectedType(type === selectedType ? null : type)}
                className={`flex items-center justify-between py-1 cursor-pointer group transition-colors ${
                  selectedType === type ? "text-black font-bold" : "text-black/60 hover:text-black"
                }`}
              >
                <span className="text-base font-medium capitalize">{type}</span>
                <ChevronRight size={16} className="text-black/40" />
              </div>
            ))
          ) : (
            <span className="text-xs text-gray-400 italic">No sub-types found</span>
          )}
        </div>
        <div className="pb-6 border-b border-black/10">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Price</span>
            <ChevronUp size={20} />
          </div>
          <div className="px-2">
              <div className="relative w-full h-1.5 bg-[#F0F0F0] rounded-full mt-4">
                <div
                  className="absolute h-full bg-black rounded-full z-10"
                  style={{
                    left: `${(priceRange.min / 500) * 100}%`,
                    right: `${100 - (priceRange.max / 500) * 100}%`,
                  }}
                ></div>
                <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: Math.min(Number(e.target.value), priceRange.max - 20) }))}
                    className="absolute w-full -top-1 pointer-events-none appearance-none bg-transparent z-20 
                    [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
                />
                <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: Math.max(Number(e.target.value), priceRange.min + 20) }))}
                    className="absolute w-full -top-1 pointer-events-none appearance-none bg-transparent z-20 
                    [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
                />
              </div>
              <div className="flex justify-between mt-6 text-sm font-bold text-black">
                <span>${priceRange.min}</span>
                <span>${priceRange.max}</span>
              </div>
          </div>
        </div>
        <div className="pb-6 border-b border-black/10">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Colors</span>
            <ChevronUp size={20} />
          </div>
          <div className="flex flex-wrap gap-3">
            {['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#0047FF', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'].map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-9 h-9 rounded-full border border-black/10 flex items-center justify-center transition-all ${selectedColor === color ? 'ring-2 ring-black/20 ring-offset-2' : ''}`}
                style={{ backgroundColor: color }}
              >
                {selectedColor === color && (
                    <Check size={16} className={color === '#FFFFFF' || color === '#F5DD06' ? 'text-black' : 'text-white'} />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="pb-6 border-b border-black/10">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Size</span>
            <ChevronUp size={20} />
          </div>
          <div className="flex flex-wrap gap-2">
            {['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    selectedSize === size 
                    ? 'bg-black text-white' 
                    : 'bg-[#F0F0F0] text-black/60 hover:bg-black hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        <div className="pb-4">
          <div className="flex items-center justify-between mb-5">
            <span className="text-lg font-bold">Dress Style</span>
            <ChevronUp size={20} />
          </div>
          <div className="space-y-3">
            {['Casual', 'Formal', 'Party', 'Gym'].map((item) => (
              <Link
                key={item}
                to={`/category/${item.toLowerCase()}`}
                className="flex items-center justify-between py-1 text-black/60 hover:text-black transition-colors"
              >
                <span className="text-base font-medium">{item}</span>
                <ChevronRight size={16} className="text-black/40" />
              </Link>
            ))}
          </div>
        </div>
        <Button className="w-full mt-2 rounded-full py-4 font-bold text-base bg-black text-white hover:opacity-90 transition-all">
          Apply Filter
        </Button>
      </div>
    </aside>
  );
};

export default Filter;