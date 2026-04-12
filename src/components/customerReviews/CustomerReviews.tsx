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
  const [visibleCount, setVisibleCount] = useState(6);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const reviewsQuery = useQuery({ queryKey: ['reviews'], queryFn: getReviews });
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: getUsers });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -340 : 340,
        behavior: 'smooth'
      });
    }
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  if (reviewsQuery.isLoading || usersQuery.isLoading)
    return <div className="p-10 text-center text-gray-500">Yükleniyor...</div>;

  if (reviewsQuery.isError) return null;

  const combinedData: ReviewWithUser[] = reviewsQuery.data?.map((review: Review) => ({
    ...review,
    userName:
      usersQuery.data?.find((u: User) => u._id === review.userId)?.name ||
      "Unknown User"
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
                className={`pb-4 px-2 text-sm md:text-base capitalize ${
                  activeTab === tab
                    ? 'text-black font-semibold'
                    : 'text-gray-400'
                }`}
              >
                {tab === 'reviews'
                  ? 'Rating & Reviews'
                  : tab === 'details'
                  ? 'Product Details'
                  : 'FAQs'}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'reviews' ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">
                All Reviews ({combinedData?.length})
              </h2>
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
                  className="px-8 py-3 border rounded-full hover:bg-black hover:text-white transition"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-20 text-center text-gray-400">
            UI tasarımı yok
          </div>
        )}
      </div>
    );
  };

  const renderCarouselView = () => (
    <div className="w-full">
      
      <div className="px-6 md:px-10 mb-10 flex justify-between items-end">
        <h2 className="text-3xl md:text-5xl font-black uppercase">
          OUR HAPPY CUSTOMERS
        </h2>

        <div className="flex gap-3">
          <button onClick={() => scroll('left')} className="p-2 border rounded-full">
            <ArrowLeft />
          </button>
          <button onClick={() => scroll('right')} className="p-2 border rounded-full">
            <ArrowRight />
          </button>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">

        <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" />

        <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" />

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-6 md:px-10 pb-6 no-scrollbar scroll-smooth snap-x"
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
    <section className={`w-full bg-white ${view === 'carousel' ? 'py-16' : 'py-8'}`}>
      
      {view === 'grid' ? (
        <div className="max-w-screen-xl mx-auto px-6">
          {renderGridView()}
        </div>
      ) : (
        renderCarouselView() 
      )}

    </section>
  );
};

export default CustomerReviews;