import axios from "axios";
import {getToken} from "../keycloak/KeycloakService";

const COMMANDE_API = "http://localhost:8222/commandes";

const authHeader = () => ({
    headers: { Authorization: `Bearer ${getToken()}` },
});

export const createCommande = (commande) =>
    axios.post(COMMANDE_API, commande, authHeader());

export const getCommandesByClient = (clientId) =>
    axios.get(`${COMMANDE_API}/client/${clientId}`, authHeader());
