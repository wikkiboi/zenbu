import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;
if (!baseURL) throw new Error("VITE_API_URL is not set");

export const api = axios.create({ baseURL, timeout: 10_000 });
