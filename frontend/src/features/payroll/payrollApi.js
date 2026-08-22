import apiClient from "../../shared/apiClient";

export const getMyPayroll = () => apiClient.get("/payroll/me");
export const getAllPayroll = () => apiClient.get("/payroll/all");
export const updatePayroll = (employeeId, data) => apiClient.patch(`/payroll/${employeeId}`, data);
