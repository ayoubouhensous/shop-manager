import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import {initKeycloak} from "./keycloak/KeycloakService";

const Root = () => {
    const [keycloakReady, setKeycloakReady] = useState(false);

    useEffect(() => {
        initKeycloak(() => setKeycloakReady(true));
    }, []);

    if (!keycloakReady) return <div>Chargement...</div>;

    return <App />;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <Root />
    </React.StrictMode>
);

reportWebVitals();
