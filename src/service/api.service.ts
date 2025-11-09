import axios from "axios";
import { BASE_URL } from "@/utils/constants";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const homesouk = localStorage.getItem("homesouk_admin");
    const token = JSON.parse(homesouk as any);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token?.homesouk_token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
