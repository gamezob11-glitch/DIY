import axios from "axios";
import TokenService from "./token.service";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1/",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor สำหรับ request
API.interceptors.request.use(
  (config) => {
    const token = TokenService.getLocalAccessToken();
    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor สำหรับ response
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      TokenService.removeUser();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ฟังก์ชันดึงข้อมูลสินค้าทั้งหมด
export const fetchProducts = async () => {
  const response = await API.get("products"); // เปลี่ยน endpoint ตามหลัง baseURL
  return response.data;
};

export default API;
