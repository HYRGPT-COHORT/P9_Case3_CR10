import api from "./api";

export const loginUser = async (data) => {
  const res = await api.post("/users/login", data);
  return res.data;
};

export const signupUser = async (data) => {
  const res = await api.post("/users", data);
  return res.data;
};

export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};
