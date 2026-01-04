import { Link } from "react-router-dom";
import ProductList from "../components/ProductList";

function ProductListPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-6">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Produits
                </h2>

                <Link
                    to="/products/create"
                    className="inline-flex items-center px-4 py-2 rounded-md
                     bg-blue-600 text-white font-medium
                     hover:bg-blue-700 transition"
                >
                    + Créer un produit
                </Link>
            </div>

            {/* Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <ProductList />
            </div>

        </div>
    );
}

export default ProductListPage;
