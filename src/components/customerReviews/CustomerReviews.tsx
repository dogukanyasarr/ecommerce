import { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getReviews, getUsers } from '../../services/Api';
import type { Review, ReviewWithUser, User } from '../../types/Review';
import ReviewCard from '../ReviewCard/ReviewCard';

const CustomerReviews = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const reviewsQuery = useQuery({ queryKey: ['reviews'], queryFn: getReviews });
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: getUsers });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 340;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  if (reviewsQuery.isLoading || usersQuery.isLoading) return <div className="p-10 text-center text-gray-500">Yükleniyor...</div>;
  if (reviewsQuery.isError || usersQuery.isError) return null;

  const combinedData: ReviewWithUser[] = reviewsQuery.data?.map((review: Review) => {
    const user = usersQuery.data?.find((u: User) => u._id === review.userId);
    return {
      ...review,
      userName: user ? user.name : "Unknown User"
    };
  });

  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 mb-10 flex justify-between items-end">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-4 mb-1">
          <button
            onClick={() => scroll('left')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} strokeWidth={2} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowRight size={24} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="relative w-full">
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 overflow-x-auto px-6 md:px-[10%] pb-6 no-scrollbar
                     scroll-smooth snap-x snap-mandatory
                     [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          {combinedData?.map((item) => (
            <div key={item._id} className="flex-shrink-0 w-[300px] md:w-[350px] snap-start">
              <ReviewCard data={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;