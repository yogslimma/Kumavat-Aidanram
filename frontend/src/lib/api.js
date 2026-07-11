import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

export const fetchProjects = (category) =>
  api.get("/projects", { params: category && category !== "All" ? { category } : {} }).then((r) => r.data);

export const fetchRates = () => api.get("/rates").then((r) => r.data);
export const fetchTestimonials = () => api.get("/testimonials").then((r) => r.data);
export const createInquiry = (payload) => api.post("/inquiries", payload).then((r) => r.data);
