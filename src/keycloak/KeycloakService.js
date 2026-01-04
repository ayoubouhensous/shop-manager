import Keycloak from "keycloak-js";

// Crée une instance unique
const keycloak = new Keycloak({
    url: "http://localhost:8080",
    realm: "myrealm",
    clientId: "gateway-client",
});

const initKeycloak = (onAuthenticatedCallback) => {
    // Vérifie si déjà initialisé pour éviter l'erreur
    if (keycloak.authenticated) {
        onAuthenticatedCallback();
        return;
    }

    keycloak.init({
        onLoad: "login-required",
        checkLoginIframe: false,
    }).then((authenticated) => {
        if (authenticated) {
            console.log("Authenticated");
            onAuthenticatedCallback();
        } else {
            keycloak.login();
        }
    }).catch((err) => console.error("Keycloak init failed", err));
};

const getToken = () => keycloak.token;
const doLogout = () => keycloak.logout();

export { keycloak, initKeycloak, getToken, doLogout };
