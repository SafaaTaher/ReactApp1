import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://fakestoreapi.com", // الأساس لكل الطلبات
  headers: {
    "Content-Type": "application/json",
  },
});

// ممكن تضيفي هنا إعدادات متقدمة زي الـ interceptors لو احتجتِ لاحقًا
export default axiosInstance;
