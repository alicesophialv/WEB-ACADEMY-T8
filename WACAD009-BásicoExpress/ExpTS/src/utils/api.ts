import axios from "axios";
import getEnv from "./getEnv.js";

const env = getEnv();       

const api = axios.create({
    baseURL: env.API_URL,
});

export default api;