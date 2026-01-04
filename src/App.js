import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductListPage from "./page/ProductListPage";
import ProductCreatePage from "./page/ProductCreatePage";
import CommandeListPage from "./page/CommandeListPage";
import CommandeCreatePage from "./page/CommandeCreatePage";

function App() {
    return (
        <Router>
            <Navbar />
            <div style={{ padding: "20px" }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/products" />} />

                    {/* Produits */}
                    <Route path="/products" element={<ProductListPage />} />
                    <Route path="/products/create" element={<ProductCreatePage />} />

                    {/* Commandes */}
                    <Route path="/commandes" element={<CommandeListPage />} />
                    <Route path="/commandes/create" element={<CommandeCreatePage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
