import { useState } from "react";
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api'; // getReviews veya getUsers varsa buraya ekle
import homeImage from "../../assets/images/homePage_image.jpg";
import BrandLogos from "../../components/brandLogo/BrandLogo";
import ProductSection from "../../components/productSection/ProductSection";
import Divider from "../../components/divider";
import HomeStyleSection from '../../components/homeStyleSection/HomeStyleSection';
import CustomerReviews from "../../components/customerReviews/CustomerReviews";
import Footer from "../../components/footer/Footer";
import type { Product } from "../../types/Product";

function HomePage() {
    const [showAllArrivals, setShowAllArrivals] = useState(false);
    const [showAllTopSelling, setShowAllTopSelling] = useState(false);

    const { data: products, isLoading, isError } = useQuery<Product[]>({
        queryKey: ['products'],
        queryFn: getProducts,
    });

    if (isLoading) return <div className="p-20 text-center font-bold">Yükleniyor...</div>;
    if (isError) return <div className="p-20 text-center text-red-500">Bir hata oluştu!</div>;

    const totalProductsCount = products?.length || 0;
    const totalBrandsCount = products
        ? new Set(products.map(p => p.brand).filter(Boolean)).size
        : 0;
    const happyCustomersCount = 30000 + (products?.length || 0);

    const newArrivals = showAllArrivals ? products : products?.slice(0, 4);
    const topSelling = showAllTopSelling ? products : products?.slice(4, 8);

    return (
        <div className="w-full">
            <div className="w-full bg-[#F2F0F1] flex flex-col md:flex-row h-auto md:h-[90vh] overflow-hidden">
                <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-12 md:py-0">
                    <h1 className="text-5xl md:text-[72px] font-black text-black leading-[1] md:leading-[0.9] tracking-tighter">
                        FIND CLOTHES <br />
                        THAT MATCHES <br />
                        YOUR STYLE
                    </h1>
                    <p className="mt-6 text-gray-500 text-base max-w-md leading-relaxed">
                        Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
                    </p>
                    <button className="mt-8 px-16 py-4 bg-black text-white rounded-full hover:bg-gray-800 transition w-full md:w-fit font-medium text-lg">
                        Shop Now
                    </button>

                    <div className="mt-12 flex flex-wrap justify-center md:justify-start gap-8 md:gap-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-black">
                                {totalBrandsCount}+
                            </h2>
                            <p className="text-gray-500 text-sm">International Brands</p>
                        </div>
                        <div className="border-l border-gray-300 h-12 hidden md:block"></div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-black">
                                {totalProductsCount.toLocaleString()}+
                            </h2>
                            <p className="text-gray-500 text-sm">High-Quality Products</p>
                        </div>
                        <div className="border-l border-gray-300 h-12 hidden md:block"></div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-black">
                                {happyCustomersCount.toLocaleString()}+
                            </h2>
                            <p className="text-gray-500 text-sm">Happy Customers</p>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-1/2 h-[450px] md:h-full relative bg-[#F2F0F1]">
                    <img
                        src={homeImage}
                        alt="home"
                        className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-10 right-8 md:top-14 md:right-16 text-[60px] md:text-[120px] leading-none select-none">✦</div>
                    <div className="absolute top-[40%] left-6 md:left-12 text-3xl md:text-7xl select-none">✦</div>
                </div>
            </div>

            <BrandLogos />

            <ProductSection
                title="NEW ARRIVALS"
                products={newArrivals || []}
                showViewAll={!showAllArrivals}
                onViewAll={() => setShowAllArrivals(true)}
            />

            <Divider className="w-4/5 mx-auto" />

            <ProductSection
                title="TOP SELLING"
                products={topSelling || []}
                showViewAll={!showAllTopSelling}
                onViewAll={() => setShowAllTopSelling(true)}
            />
            <HomeStyleSection />
            <CustomerReviews view="carousel" />
            <Footer />
        </div>
    );
}

export default HomePage;