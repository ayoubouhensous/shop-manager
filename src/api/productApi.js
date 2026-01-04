import axios from "axios";
import {getToken} from "../keycloak/KeycloakService";

const PRODUCT_API = "http://localhost:8222/products";

const authHeader = () => ({
    headers: { Authorization: `Bearer ${getToken()}` },
});

export const getAllProducts = () => axios.get(PRODUCT_API, authHeader());

export const createProduct = (product) =>
    axios.post(PRODUCT_API, product, authHeader());

export const updateProduct = (id, product) =>
    axios.put(`${PRODUCT_API}/${id}`, product, authHeader());

export const deleteProduct = (id) =>
    axios.delete(`${PRODUCT_API}/${id}`, authHeader());
