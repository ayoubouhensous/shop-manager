import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../api/productApi";
import ProductEditModal from "./ProductEditModal";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);

    const loadProducts = () => {
        getAllProducts().then(res => setProducts(res.data));
    };

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">

            <h2 className="text-3xl font-bold text-gray-800">
                Gestion des produits
            </h2>


            {/* Table */}
            <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                    <tr>
                        <th className="px-4 py-3">Nom</th>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3">Prix</th>
                        <th className="px-4 py-3">Stock</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {products.map(p => (
                        <tr key={p.id} className="border-b hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium">{p.name}</td>
                            <td className="px-4 py-3">{p.description || "-"}</td>
                            <td className="px-4 py-3">{p.price} DH</td>
                            <td className="px-4 py-3">{p.stock}</td>
                            <td className="px-4 py-3 text-center space-x-3">
                                <button
                                    onClick={() => setEditingProduct(p)}
                                    className="text-blue-600 hover:text-blue-800 font-medium"
                                >
                                    Modifier
                                </button>
                                <button
                                    onClick={() => deleteProduct(p.id).then(loadProducts)}
                                    className="text-red-600 hover:text-red-800 font-medium"
                                >
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Modal EDIT */}
            {editingProduct && (
                <ProductEditModal
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                    onUpdated={loadProducts}
                />
            )}

        </div>
    );
}

export default ProductList;
