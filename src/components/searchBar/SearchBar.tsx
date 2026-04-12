import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";

interface SearchBarProps {
    products: Product[] | undefined;
    isMobile?: boolean;
    onItemClick?: () => void;
}

function SearchBar({ products, isMobile = false, onItemClick }: SearchBarProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [debounced, setDebounced] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(searchTerm), 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const filteredProducts = products?.filter((product) =>
        product.title.toLowerCase().includes(debounced.toLowerCase())
    );

    return (
        <div className={`relative ${!isMobile ? "hidden md:flex flex-1 max-w-lg" : "w-full"}`}>
            <div className="w-full bg-[#F0EEED] rounded-full px-4 py-3 flex items-center gap-3 font-medium">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent outline-none text-sm"
                />
            </div>

            {searchTerm && (
                <div className="absolute top-full left-0 w-full bg-white shadow-2xl rounded-2xl mt-3 max-h-[450px] overflow-y-auto z-50 border border-gray-100 divide-y divide-gray-50">
                    <div className="p-3 text-[10px] uppercase tracking-widest text-gray-400 font-bold bg-gray-50/50">
                        Suggested Products
                    </div>
                    
                    {filteredProducts && filteredProducts.length > 0 ? (
                        filteredProducts.slice(0, 8).map((product) => (
                            <Link
                                key={product._id}
                                to={`/product/${product._id}`}
                                className="flex items-center gap-4 px-4 py-3 hover:bg-[#F0EEED] transition-all group"
                                onClick={() => {
                                    setSearchTerm("");
                                    if (onItemClick) onItemClick();
                                }}
                            >
                                <div className="w-12 h-12 bg-[#F3F3F3] rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                                    <img 
                                        src={product.image} 
                                        alt={product.title} 
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform p-1"
                                    />
                                </div>

                                <div className="flex flex-col flex-1 overflow-hidden">
                                    <h4 className="text-sm font-bold text-black truncate leading-tight group-hover:text-red-500 transition-colors">
                                        {product.title}
                                    </h4>
                                    <span className="text-[11px] text-gray-500 capitalize">{product.category}</span>
                                </div>

                                <div className="text-sm font-black text-black">${product.price}</div>
                            </Link>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                            <Search className="w-8 h-8 text-gray-200 mb-2" />
                            <p className="text-sm text-gray-500 font-medium">No results found.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default SearchBar;