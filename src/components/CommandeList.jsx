import { useState } from "react";
import { getCommandesByClient } from "../api/commandeApi";

function CommandeList() {
    const [clientId, setClientId] = useState("");
    const [commandes, setCommandes] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadCommandes = () => {
        if (!clientId) return;

        setLoading(true);
        getCommandesByClient(clientId)
            .then(res => setCommandes(res.data))
            .finally(() => setLoading(false));
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-8">

            {/* Header */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Commandes du client
                </h2>
                <p className="text-sm text-gray-500">
                    Rechercher les commandes par identifiant client
                </p>
            </div>

            {/* Search */}
            <div className="flex gap-3 mb-8">
                <input
                    type="string"
                    placeholder="Client ID"
                    value={clientId}
                    onChange={e => setClientId(e.target.value)}
                    className="flex-1 rounded-md border border-gray-300 px-3 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    onClick={loadCommandes}
                    className="px-5 py-2 rounded-md bg-blue-600 text-white font-medium
                     hover:bg-blue-700 transition"
                >
                    Rechercher
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <p className="text-gray-500">Chargement des commandes...</p>
            )}

            {/* List */}
            <div className="space-y-6">
                {commandes.map(c => (
                    <div
                        key={c.id}
                        className="bg-white border border-gray-200 rounded-lg shadow-sm p-6"
                    >
                        {/* Commande header */}
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="text-lg font-semibold text-gray-800">
                                Commande #{c.id}
                            </h4>

                            <span className="text-sm px-3 py-1 rounded-full
                               bg-gray-100 text-gray-700">
                {c.statut}
              </span>
                        </div>

                        {/* Infos */}
                        <p className="text-sm text-gray-600 mb-3">
                            Montant total :{" "}
                            <span className="font-medium text-gray-800">
                {c.montantTotal} DH
              </span>
                        </p>

                        {/* Produits */}
                        <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">
                                Produits
                            </p>

                            <ul className="space-y-1 text-sm text-gray-600">
                                {c.products.map((p, i) => (
                                    <li
                                        key={i}
                                        className="flex justify-between border-b last:border-b-0 py-1"
                                    >
                                        <span>{p.name}</span>
                                        <span className="font-medium">x{p.quantity}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}

                {/* Empty state */}
                {!loading && commandes.length === 0 && clientId && (
                    <p className="text-gray-500 text-center">
                        Aucune commande trouvée pour ce client.
                    </p>
                )}
            </div>
        </div>
    );
}

export default CommandeList;
