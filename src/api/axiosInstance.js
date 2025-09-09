import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "/api/svc/archive/v1",
  timeout: 8000,
  headers: { Accept: "application/json" },
});
