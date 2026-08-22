import apiClient from "../../shared/apiClient";

export const checkIn = () => apiClient.post("/attendance/checkin");
export const checkOut = () => apiClient.post("/attendance/checkout");
export const getMyAttendance = (range = "weekly") => apiClient.get(`/attendance/my?range=${range}`);
export const getAllAttendance = (date) => apiClient.get(`/attendance/all${date ? `?date=${date}` : ""}`);
