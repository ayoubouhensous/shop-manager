import { Link } from "react-router-dom";
import CommandeForm from "../components/CommandeForm";

function CommandeCreatePage() {
    return (
        <div>
            <h2>Créer une commande</h2>
            <Link to="/commandes">Retour à la liste</Link>
            <CommandeForm />
        </div>
    );
}

export default CommandeCreatePage;
