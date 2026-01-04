import { useState, useEffect } from "react";
import { createCommande } from "../api/commandeApi";
import { getAllProducts } from "../api/productApi"; // ton API products

function CommandeForm() {
    const [clientId, setClientId] = useState("");
    const [products, setProducts] = useState([]); // Liste des produits disponibles
    const [selectedProducts, setSelectedProducts] = useState([]); // Produits choisis avec quantité

    // Charger les produits depuis ton backend
    useEffect(() => {
        getAllProducts()
            .then(res => setProducts(res.data))
            .catch(err => console.error("Erreur chargement produits:", err));
    }, []);

    const handleAddProduct = () => {
        setSelectedProducts([...selectedProducts, { idProduct: "", name: "", quantity: 1 }]);
    };

    const handleProductChange = (index, field, value) => {
        const newSelected = [...selectedProducts];
        newSelected[index][field] = field === "quantity" ? Number(value) : value;

        // Remplir le nom automatiquement si on change l'ID
        if (field === "idProduct") {
            const prod = products.find(p => p.id === Number(value));
            newSelected[index].name = prod ? prod.name : "";
        }

        setSelectedProducts(newSelected);
    };

    const handleRemoveProduct = (index) => {
        const newSelected = [...selectedProducts];
        newSelected.splice(index, 1);
        setSelectedProducts(newSelected);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const commande = {
            clientId,
            products: selectedProducts.map(p => ({
                idProduct: Number(p.idProduct),
                name: p.name,
                quantity: Number(p.quantity)
            }))
        };

        createCommande(commande)
            .then(() => {
                alert("Commande créée avec succès");
                setClientId("");
                setSelectedProducts([]);
            })
            .catch(err => console.error("Erreur création commande:", err));
    };

    return (
        <div className="max-w-xl mx-auto px-6 py-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Créer une commande
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Client ID */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Client ID
                        </label>
                        <input
                            type="string"
                            placeholder="Ex: 12"
                            value={clientId}
                            onChange={e => setClientId(e.target.value)}
                            className="w-full rounded-md border border-gray-300 px-3 py-2
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {/* Produits */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Produits
                        </label>

                        {selectedProducts.map((p, index) => (
                            <div key={index} className="flex gap-2 mb-2 items-center">
                                <select
                                    value={p.idProduct}
                                    onChange={e => handleProductChange(index, "idProduct", e.target.value)}
                                    className="flex-1 rounded-md border border-gray-300 px-3 py-2"
                                    required
                                >
                                    <option value="">-- Choisir un produit --</option>
                                    {products.map(prod => (
                                        <option key={prod.id} value={prod.id}> {prod.name} (Stock: {prod.stock})</option>
                                    ))}
                                </select>

                                <input
                                    type="number"
                                    min="1"
                                    max={p.idProduct ? products.find(prod => prod.id === Number(p.idProduct))?.stock : undefined}
                                    value={p.quantity}
                                    onChange={e => handleProductChange(index, "quantity", e.target.value)}
                                    className="w-20 rounded-md border border-gray-300 px-2 py-1"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => handleRemoveProduct(index)}
                                    className="text-red-500 font-bold"
                                >
                                    X
                                </button>
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={handleAddProduct}
                            className="mt-2 px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600"
                        >
                            Ajouter un produit
                        </button>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="px-5 py-2 rounded-md bg-blue-600 text-white font-medium
                         hover:bg-blue-700 transition"
                        >
                            Créer la commande
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CommandeForm;
