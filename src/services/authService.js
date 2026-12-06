import api from "./api";

const loginUser = async (email, password) => {
const response = await api.post("/user/login", {
    email,
    password,
  });

  return response.data;
};

const authService = {
  loginUser,
};

export default authService;