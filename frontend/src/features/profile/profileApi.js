import apiClient from "../../shared/apiClient";

export const getMyProfile = () => apiClient.get("/profile/me");
export const updateMyProfile = (data) => apiClient.patch("/profile/me", data);
export const getAllProfiles = () => apiClient.get("/profile/all");
export const adminUpdateProfile = (id, data) => apiClient.patch(`/profile/${id}`, data);
