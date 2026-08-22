import apiClient from "../../shared/apiClient";

export const applyLeave = (data) => apiClient.post("/leave/apply", data);
export const getMyLeaves = () => apiClient.get("/leave/my");
export const getAllLeaves = () => apiClient.get("/leave/all");
export const updateLeaveStatus = (id, data) => apiClient.patch(`/leave/${id}/status`, data);
