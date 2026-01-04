import { Link } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { FaArrowLeft } from "react-icons/fa"; // import de l'icône

function ProductCreatePage() {
    const handleProductSaved = () => {
        console.log("Produit créé avec succès");
        // plus tard : navigation, toast, refresh...
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Créer un produit</h2>

            {/* Lien avec icône */}
            <Link
                to="/products"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
            >
                <FaArrowLeft className="mr-2" /> {/* l'icône avant le texte */}
                Retour à la liste
            </Link>

            <ProductForm onProductSaved={handleProductSaved} />
        </div>
    );
}

export default ProductCreatePage;
