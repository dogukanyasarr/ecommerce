import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Settings2 } from 'lucide-react';
import { getReviews, getUsers } from '../../services/Api';
import type { Review, ReviewWithUser, User } from '../../types/Review';
import ReviewCard from '../ReviewCard/ReviewCard';

interface CustomerReviewsProps {
  view?: 'carousel' | 'grid';
}

const CustomerReviews = ({ view = 'carousel' }: CustomerReviewsProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'faqs'>('reviews');
  const [visibleCount, setVisibleCount] = useState(6); // 3 satır (her satırda 2 kart)
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const reviewsQuery = useQuery({ queryKey: ['reviews'], queryFn: getReviews });
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: getUsers });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  if (reviewsQuery.isLoading || usersQuery.isLoading) return <div className="p-10 text-center text-gray-500">Yükleniyor...</div>;
  if (reviewsQuery.isError) return null;

  const combinedData: ReviewWithUser[] = reviewsQuery.data?.map((review: Review) => ({
    ...review,
    userName: usersQuery.data?.find((u: User) => u._id === review.userId)?.name || "Unknown User"
  }));

  const renderGridView = () => {
    const visibleData = combinedData?.slice(0, visibleCount);
    const hasMore = combinedData && visibleCount < combinedData.length;

    return (
      <div className="w-full">
        <div className="border-b border-gray-100 mb-8">
          <div className="flex justify-around items-center">
            {['details', 'reviews', 'faqs'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-4 px-2 text-sm md:text-base capitalize transition-all relative ${
                  activeTab === tab 
                  ? 'text-black font-semibold' 
                  : 'text-gray-400 font-medium'
                }`}
              >
                {tab === 'reviews' ? 'Rating & Reviews' : tab === 'details' ? 'Product Details' : 'FAQs'}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black animate-in fade-in duration-300" />
                )}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'reviews' ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-black">All Reviews</h2>
                <span className="text-gray-400 font-normal">({combinedData?.length})</span>
              </div>
              <div className="flex gap-2">
                <button className="p-2.5 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <Settings2 size={20} />
                </button>
                <select className="hidden md:block bg-gray-100 px-4 py-2 rounded-full text-sm font-bold border-none outline-none">
                  <option>Latest</option>
                </select>
                <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-black/80 transition-all">
                  Write a Review
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleData?.map((item) => (
                <ReviewCard key={item._id} data={item} isGrid />
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-12">
                <button 
                  onClick={handleLoadMore}
                  className="px-10 py-3 border border-gray-200 rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all duration-300 shadow-sm"
                >
                  Load More Reviews
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="py-24 text-center text-gray-400 font-medium animate-pulse">
            UI tasarımı oluşturulmamış
          </div>
        )}
      </div>
    );
  };

  const renderCarouselView = () => (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto px-6 mb-10 flex justify-between items-end">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-4 mb-1">
          <button onClick={() => scroll('left')} className="p-2 hover:bg-gray-100 rounded-full transition-colors border">
            <ArrowLeft size={24} />
          </button>
          <button onClick={() => scroll('right')} className="p-2 hover:bg-gray-100 rounded-full transition-colors border">
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
      <div className="relative w-full">
        <div 
          ref={scrollRef} 
          className="flex gap-4 md:gap-6 overflow-x-auto px-6 md:px-[10%] pb-6 no-scrollbar scroll-smooth snap-x"
        >
          {combinedData?.map((item) => (
            <div key={item._id} className="flex-shrink-0 w-[300px] md:w-[400px] snap-start">
              <ReviewCard data={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section className={`w-full bg-white ${view === 'carousel' ? 'py-16 overflow-hidden' : 'py-8'}`}>
      <div className="max-w-screen-xl mx-auto px-6">
        {view === 'grid' ? renderGridView() : renderCarouselView()}
      </div>
    </section>
  );
};

export default CustomerReviews;