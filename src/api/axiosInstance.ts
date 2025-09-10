import axios, { AxiosInstance } from "axios";

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: "/api/svc/archive/v1",
  timeout: 8000,
  headers: { Accept: "application/json" },
});
