import { Link } from "react-router-dom";
import { ShoppingCart, User, ChevronDown, Sparkles, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/Api";
import type { Product } from "../../types/Product";
import { useCartStore } from "../../store/UseCardStore";
import SearchBar from "../searchBar/SearchBar";

function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const cart = useCartStore((state) => state.cart);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const { data: products } = useQuery<Product[]>({
        queryKey: ["products"],
        queryFn: getProducts,
    });

    const productCategories = products
        ? Array.from(new Set(products.map((p) => p.category).filter(Boolean)))
        : [];

    return (
        <nav className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button className="lg:hidden p-1" onClick={() => setIsSidebarOpen(true)}>
                        <Menu size={24} />
                    </button>
                    <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter">SHOP.CO</Link>
                </div>

                <div className="hidden lg:flex items-center gap-6 text-base font-medium">
                    <div className="relative" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={() => setIsDropdownOpen(false)}>
                        <button className="flex items-center gap-1 py-2">
                            Shop <ChevronDown size={16} className={isDropdownOpen ? 'rotate-180 transition-transform' : ''} />
                        </button>
                        {isDropdownOpen && (
                            <div className="absolute top-full -left-4 pt-2 w-52 z-50">
                                <div className="bg-white border rounded-2xl py-3 shadow-xl overflow-hidden">
                                    {productCategories.map((cat) => (
                                        <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="flex items-center gap-3 px-6 py-3 hover:bg-[#F0EEED] transition-colors text-sm font-semibold capitalize">
                                            <Sparkles size={14} className="text-yellow-500" /> {cat}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <Link to="/sale">On Sale</Link>
                    <Link to="/new-arrivals">New Arrivals</Link>
                    <Link to="/brands">Brands</Link>
                </div>

                <SearchBar products={products} />

                <div className="flex items-center gap-2 md:gap-4">
                    <button className="md:hidden p-1"><Search size={24} /></button>
                    <Link to="/basket" className="relative p-1">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#FF3333] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                        )}
                    </Link>
                    <button className="p-1"><User size={24} /></button>
                </div>
            </div>

            {isSidebarOpen && (
                <>
                    <div className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
                    <div className="fixed inset-y-0 left-0 w-[300px] bg-white z-[70] p-6 flex flex-col gap-8 shadow-2xl">
                        <div className="flex justify-between items-center">
                            <span className="text-2xl font-black">SHOP.CO</span>
                            <button onClick={() => setIsSidebarOpen(false)}><X size={28} /></button>
                        </div>
                        
                        <SearchBar products={products} isMobile={true} onItemClick={() => setIsSidebarOpen(false)} />

                        <div className="flex flex-col gap-6 font-bold text-lg">
                            {productCategories.map((cat) => (
                                <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="capitalize" onClick={() => setIsSidebarOpen(false)}>{cat}</Link>
                            ))}
                            <Link to="/sale" onClick={() => setIsSidebarOpen(false)}>On Sale</Link>
                            <Link to="/new-arrivals" onClick={() => setIsSidebarOpen(false)}>New Arrivals</Link>
                            <Link to="/brands" onClick={() => setIsSidebarOpen(false)}>Brands</Link>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
}

export default Navbar;