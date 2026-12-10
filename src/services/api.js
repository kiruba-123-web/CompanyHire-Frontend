
import axios from "axios";

const api = axios.create({
  baseURL: "https://companyhire-backend.onrender.com",
});

api.interceptors.request.use((config) => {

  // Do not attach an old token to login requests
  if (config.url?.includes("/user/login")) {
    delete config.headers.Authorization;
    return config;
  }

  const savedUser = localStorage.getItem("companyhire_user");

  if (savedUser) {
    const user = JSON.parse(savedUser);

    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  }

  // Handle resume uploads
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

export default api;
