import apiClient from "../../shared/apiClient";

export const signup = (data) => apiClient.post("/auth/signup", data);
export const login = (data) => apiClient.post("/auth/login", data);
export const verifyEmail = (token) => apiClient.get(`/auth/verify-email/${token}`);
