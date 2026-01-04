import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct, updateProduct } from "../api/productApi";

const emptyProduct = {
    id: null,
    name: "",
    description: "",
    price: "",
    stock: ""
};

function ProductForm({ onProductSaved, productToEdit = null, onCancelEdit }) {
    const [product, setProduct] = useState(emptyProduct);
    const navigate = useNavigate();

    useEffect(() => {
        if (productToEdit) {
            setProduct({
                id: productToEdit.id,
                name: productToEdit.name,
                description: productToEdit.description || "",
                price: productToEdit.price,
                stock: productToEdit.stock
            });
        }
    }, [productToEdit]);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            name: product.name,
            description: product.description,
            price: Number(product.price),
            stock: Number(product.stock)
        };

        try {
            if (product.id) {
                await updateProduct(product.id, payload);
            } else {
                await createProduct(payload);
            }

            onProductSaved?.();
            setProduct(emptyProduct);

            // 🔁 Redirection vers la liste des produits
            navigate("/products");

        } catch (error) {
            console.error("Erreur lors de l'enregistrement du produit", error);
            alert("Erreur lors de l'enregistrement du produit");
        }
    };

    return (
        <div className=" flex  justify-center bg-gray-100">
            <div className="max-w-xl w-full bg-white border rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4 text-center">
                    {product.id ? "Modifier le produit" : "Ajouter un produit"}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        name="name"
                        placeholder="Nom"
                        value={product.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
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
                            required
                            className="border rounded px-3 py-2"
                        />

                        <input
                            name="stock"
                            type="number"
                            placeholder="Stock"
                            value={product.stock}
                            onChange={handleChange}
                            required
                            className="border rounded px-3 py-2"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium"
                    >
                        {product.id ? "Mettre à jour" : "Ajouter"}
                    </button>

                    {product.id && onCancelEdit && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="w-full py-2 bg-gray-300 rounded"
                        >
                            Annuler
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default ProductForm;
