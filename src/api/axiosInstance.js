import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "",
  timeout: 8000,
  headers: { Accept: "application/json" },
});
