import axios from "axios";

const apiBaseURL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

const API = axios.create({
    baseURL: apiBaseURL,
    withCredentials: true
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        try {
            const parsedToken = JSON.parse(token);
            if (parsedToken) config.headers.Authorization = `Bearer ${parsedToken}`;
        } catch {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export default API;
