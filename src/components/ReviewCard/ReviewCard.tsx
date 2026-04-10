import { Check, Star } from 'lucide-react';
import type { ReviewWithUser } from '../../types/Review';

interface Props {
  data: ReviewWithUser;
}

const ReviewCard = ({ data }: Props) => {
  return (
    <div className="border border-black/5 rounded-[20px] p-6 flex flex-col gap-3 bg-white h-full">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={18}
            strokeWidth={0}
            className={`${i < data.rating ? "fill-yellow-400" : "fill-gray-200"}`} 
          />
        ))}
      </div>
      
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg text-black tracking-tight">
          {data.userName}
        </span>
        <div className="bg-[#01AB31] text-white rounded-full p-0.5">
          <Check size={10} strokeWidth={4} />
        </div>
      </div>
      
      <p className="text-black/60 leading-relaxed text-sm md:text-base">
        "{data.comment}"
      </p>
    </div>
  );
};

export default ReviewCard;