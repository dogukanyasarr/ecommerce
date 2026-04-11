import { Check, Star, MoreHorizontal } from 'lucide-react';
import type { ReviewWithUser } from '../../types/Review';

interface Props {
  data: ReviewWithUser & { date?: string };
  isGrid?: boolean;
}

const ReviewCard = ({ data, isGrid = false }: Props) => {
  return (
    <div className={`border border-gray-200 rounded-[20px] p-6 md:p-8 flex flex-col gap-3 bg-white h-full relative transition-shadow hover:shadow-sm`}>
      
      {isGrid && (
        <button className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
          <MoreHorizontal size={20} />
        </button>
      )}

      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={18}
            className={`${i < data.rating ? "fill-[#FFC633] text-[#FFC633]" : "fill-gray-200 text-gray-200"}`} 
          />
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg text-black tracking-tight leading-none">
          {data.userName}
        </span>
        <div className="bg-[#01AB31] text-white rounded-full p-0.5">
          <Check size={10} strokeWidth={4} />
        </div>
      </div>
      
      <p className="text-black/60 leading-relaxed text-sm md:text-base italic">
        "{data.comment}"
      </p>

      {isGrid && (
        <p className="text-gray-500 text-sm font-medium mt-auto pt-4 border-t border-gray-50">
          Posted on {data.date}
        </p>
      )}
    </div>
  );
};

export default ReviewCard;