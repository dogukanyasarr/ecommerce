import { Link } from "react-router-dom";
import { ShoppingCart, User, Search, ChevronDown, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/Api";
import type { Product } from "../../types/Product";
import { useCartStore } from "../../store/UseCardStore";

function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Yan menü kontrolü

    const cart = useCartStore((state) => state.cart);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const { data: products } = useQuery<Product[]>({
        queryKey: ['products'],
        queryFn: getProducts,
    });

    const productTypes = products
        ? Array.from(new Set(products.map((p) => p.type).filter(Boolean)))
        : [];

    return (
        <nav className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex items-center justify-between gap-4">

                {/* SOL: Mobil Hamburger + Logo */}
                <div className="flex items-center gap-4">
                    <button
                        className="lg:hidden p-1"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <Menu size={24} className="text-black" />
                    </button>

                    <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter text-black uppercase">
                        SHOP.CO
                    </Link>
                </div>

                {/* ORTA: Masaüstü Nav Linkleri */}
                <div className="hidden lg:flex items-center gap-6 text-base text-black">
                    <div
                        className="relative"
                        onMouseEnter={() => setIsDropdownOpen(true)}
                        onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                        <button className="flex items-center gap-1 hover:text-black/60 transition-colors py-2 font-medium">
                            Shop
                            <ChevronDown size={16} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute top-full -left-4 pt-2 w-52 z-50">
                                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden py-3 shadow-xl">
                                    {productTypes.map((type) => (
                                        <Link
                                            key={type}
                                            to={`/category/${type.toLowerCase()}`}
                                            className="flex items-center gap-3 px-6 py-3 hover:bg-[#F0EEED] transition-all capitalize text-sm font-semibold"
                                            onClick={() => setIsDropdownOpen(false)}
                                        >
                                            <Sparkles size={14} className="text-yellow-500" />
                                            <span>{type}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <Link to="/sale" className="font-medium hover:text-black/60">On Sale</Link>
                    <Link to="/new-arrivals" className="font-medium hover:text-black/60">New Arrivals</Link>
                    <Link to="/brands" className="font-medium hover:text-black/60">Brands</Link>
                </div>

                {/* Arama Çubuğu (Masaüstü) */}
                <div className="hidden md:flex flex-1 max-w-lg bg-[#F0EEED] rounded-full px-4 py-3 items-center gap-3">
                    <Search className="w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="Search for products..." className="w-full bg-transparent outline-none text-sm font-medium" />
                </div>

                {/* SAĞ: İkonlar */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button className="md:hidden p-1"><Search size={24} /></button>
                    <Link to="/basket" className="p-1 relative">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#FF3333] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <button className="p-1"><User size={24} /></button>
                </div>
            </div>

            {/* --- MOBİL YAN MENÜ (SIDEBAR) --- */}
            {isSidebarOpen && (
                <>
                    {/* Arka Plan Karartma (Overlay) */}
                    <div
                        className="fixed inset-0 bg-black/50 z-[60]"
                        onClick={() => setIsSidebarOpen(false)}
                    />

                    {/* Menü İçeriği */}
                    <div className="fixed inset-y-0 left-0 w-full max-w-[300px] bg-white z-[70] shadow-2xl p-6 flex flex-col gap-8 transition-transform">
                        <div className="flex justify-between items-center">
                            <span className="text-2xl font-black tracking-tighter">SHOP.CO</span>
                            <button onClick={() => setIsSidebarOpen(false)}><X size={28} /></button>
                        </div>

                        <div className="flex flex-col gap-6 text-lg font-bold">
                            {/* Mobil Shop Kategorileri */}
                            <div className="space-y-4">
                                <span className="text-sm text-gray-400 uppercase tracking-widest font-medium">Shop Categories</span>
                                <div className="grid grid-cols-1 gap-3">
                                    {productTypes.map((type) => (
                                        <Link
                                            key={type}
                                            to={`/category/${type.toLowerCase()}`}
                                            className="flex items-center gap-3 py-2 border-b border-gray-50 capitalize"
                                            onClick={() => setIsSidebarOpen(false)}
                                        >
                                            <Sparkles size={16} className="text-yellow-500" />
                                            {type}
                                        </Link>
                                    ))}
                                </div>
                            </div>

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