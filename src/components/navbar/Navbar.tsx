import { Link } from "react-router-dom";
import { ShoppingCart, User, Search } from "lucide-react";

function Navbar() {
    return (
        <nav className="bg-[#ffff] border-b">
            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center gap-6">

                <Link to="/" className="text-2xl font-extrabold whitespace-nowrap">
                    SHOP.CO
                </Link>

                <div className="flex items-center gap-6 text-sm font-medium text-gray-700 whitespace-nowrap">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-black">
                        Shop <span className="text-xs">▼</span>
                    </div>

                    <Link to="/sale" className="hover:text-black">
                        On Sale
                    </Link>

                    <Link to="/new" className="hover:text-black">
                        New Arrivals
                    </Link>

                    <Link to="/brands" className="hover:text-black">
                        Brands
                    </Link>
                </div>
                <div className="flex-1 flex justify-center">
                    <div className="w-full max-w-3xl bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
                        <Search className="w-4 h-4 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search for products..."
                            className="w-full outline-none text-sm"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <ShoppingCart className="w-5 h-5 cursor-pointer" />
                    <User className="w-5 h-5 cursor-pointer" />
                </div>

            </div>
        </nav>
    );
}

export default Navbar;