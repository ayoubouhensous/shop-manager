import { useState } from "react";
import { createProduct } from "../api/productApi";

function ProductCreateForm({ onProductAdded }) {
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        stock: ""
    });

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        createProduct({
            name: product.name,
            description: product.description,
            price: Number(product.price),
            stock: Number(product.stock)
        }).then(() => {
            onProductAdded();
            setProduct({ name: "", description: "", price: "", stock: "" });
        });
    };

    return (
        <div className="max-w-xl bg-white border rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold mb-4">Ajouter un produit</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="name"
                    placeholder="Nom"
                    value={product.name}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2"
                    required
                />

                <input
                    name="description"
                    placeholder="Description"
                    value={product.description}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2"
                />

                <div className="grid grid-cols-2 gap-4">
                    <input
                        name="price"
                        type="number"
                        placeholder="Prix"
                        value={product.price}
                        onChange={handleChange}
                        className="border rounded px-3 py-2"
                        required
                    />

                    <input
                        name="stock"
                        type="number"
                        placeholder="Stock"
                        value={product.stock}
                        onChange={handleChange}
                        className="border rounded px-3 py-2"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium"
                >
                    Ajouter
                </button>
            </form>
        </div>
    );
}

export default ProductCreateForm;
