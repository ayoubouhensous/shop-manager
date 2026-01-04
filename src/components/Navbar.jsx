import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex h-16 items-center justify-between">

                    {/* Logo / Titre */}
                    <div className="text-xl font-bold text-blue-600">
                        Mini-Project
                    </div>

                    {/* Liens */}
                    <div className="flex space-x-6">
                        <NavLink
                            to="/products"
                            className={({ isActive }) =>
                                `font-medium transition ${
                                    isActive
                                        ? "text-blue-600 border-b-2 border-blue-600"
                                        : "text-gray-600 hover:text-blue-600"
                                }`
                            }
                        >
                            Produits
                        </NavLink>

                        <NavLink
                            to="/commandes"
                            className={({ isActive }) =>
                                `font-medium transition ${
                                    isActive
                                        ? "text-blue-600 border-b-2 border-blue-600"
                                        : "text-gray-600 hover:text-blue-600"
                                }`
                            }
                        >
                            Commandes
                        </NavLink>
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
