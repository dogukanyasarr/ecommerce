import homeImage from "../../assets/images/homePage_image.jpg";
import logo1 from "../../assets/images/versace.png";
import logo2 from "../../assets/images/zara.png";
import logo3 from "../../assets/images/gucci.png";
import logo4 from "../../assets/images/prada.png";
import logo5 from "../../assets/images/calvin-klein.png";

import { useState } from "react";

import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/Api';
import ProductCom from '../../components/productCom/ProductCom';
import type { Product } from '../../types/Product';
import Divider from "../../components/divider";

import HomeStyleSection from '../../components/homeStyleSection/HomeStyleSection';
import CustomerReviews from "../../components/customerReviews/CustomerReviews";
import Footer from "../../components/footer/Footer";

function HomePage() {
    const [showAll, setShowAll] = useState(false);
    const { data: products, isLoading, isError } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts,
    });

    if (isLoading) return <div className="p-20 text-center font-bold">Yükleniyor...</div>;
    if (isError) return <div className="p-20 text-center text-red-500">Bir hata oluştu!</div>;

    const newArrivals = products?.slice(0, 4);
    const topSelling = products?.slice(4, 8);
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
                            <h2 className="text-3xl md:text-4xl font-bold text-black">200+</h2>
                            <p className="text-gray-500 text-sm">International Brands</p>
                        </div>
                        <div className="border-l border-gray-300 h-12 hidden md:block"></div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-black">2,000+</h2>
                            <p className="text-gray-500 text-sm">High-Quality Products</p>
                        </div>
                        <div className="border-l border-gray-300 h-12 hidden md:block"></div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-black">30,000+</h2>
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

                    <div className="absolute top-10 right-8 md:top-14 md:right-16 text-[60px] md:text-[120px] leading-none select-none">
                        ✦
                    </div>
                    <div className="absolute top-[40%] left-6 md:left-12 text-3xl md:text-7xl select-none">
                        ✦
                    </div>
                </div>
            </div>

            <div className="w-full bg-black py-8 md:py-12 m-0 border-none">
                <div className="max-w-[1440px] mx-auto px-4 grid grid-cols-5 items-center justify-items-center">
                    <div className="w-full flex justify-center px-4 md:px-8">
                        <img src={logo1} className="max-h-6 md:max-h-10 w-auto object-contain brightness-0 invert" alt="Versace" />
                    </div>

                    <div className="w-full flex justify-center px-4 md:px-8">
                        <img src={logo2} className="max-h-6 md:max-h-10 w-auto object-contain brightness-0 invert" alt="Zara" />
                    </div>

                    <div className="w-full flex justify-center px-4 md:px-8">
                        <img src={logo3} className="max-h-6 md:max-h-10 w-auto object-contain brightness-0 invert" alt="Gucci" />
                    </div>

                    <div className="w-full flex justify-center px-4 md:px-8">
                        <img src={logo4} className="max-h-6 md:max-h-10 w-auto object-contain brightness-0 invert" alt="Prada" />
                    </div>

                    <div className="w-full flex justify-center px-4 md:px-8">
                        <img src={logo5} className="max-h-6 md:max-h-10 w-auto object-scale-down brightness-0 invert" alt="Calvin Klein" />
                    </div>

                </div>
            </div>

            <div className="max-w-screen-xl mx-auto py-12 px-4">
                <h1 className="text-4xl font-black text-center mb-12 uppercase">
                    NEW ARRIVALS
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {(showAll ? products : products?.slice(0, 4))?.map((item: Product) => (
                        <ProductCom key={item._id} product={item} />
                    ))}
                </div>

                <div className="flex justify-center mt-12">
                    <button
                        onClick={() => setShowAll(true)}
                        className="px-16 py-3 border border-gray-200 rounded-full font-semibold hover:bg-gray-100 transition"
                    >
                        View All
                    </button>
                </div>
            </div>

            <Divider className="w-5/6 mx-auto" />

            <div className="max-w-screen-xl mx-auto py-12 px-4">
                <h2 className="text-4xl font-black text-center mb-12 uppercase tracking-tighter">
                    TOP SELLING
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {topSelling?.map((item: Product) => (
                        <ProductCom key={item._id} product={item} />
                    ))}
                </div>
                <div className="flex justify-center mt-12">
                    <button className="px-16 py-3 border border-gray-200 rounded-full font-semibold hover:bg-black hover:text-white transition-all duration-300">
                        View All
                    </button>
                </div>
            </div>
            <HomeStyleSection />
            <CustomerReviews view="carousel" />
            <Footer />
        </div>
    );
}

export default HomePage;