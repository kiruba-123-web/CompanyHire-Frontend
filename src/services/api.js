
import axios from "axios";

const api = axios.create({
baseURL: "https://companyhire-backend.onrender.com",
});

api.interceptors.request.use((config) => {
  const savedUser = localStorage.getItem("companyhire_user");

  if (savedUser) {
    const user = JSON.parse(savedUser);

    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  }

  // Let the browser set multipart Content-Type and boundary
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

export default api;
