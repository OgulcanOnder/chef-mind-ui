import apiClient from "../data/apiClient";
import { LoginRequest, LoginResponse } from "../data/login";
import { RegisterRequest, RegisterResponse } from "../data/register";

export const register = async (data: RegisterRequest) => {
  const rest = await apiClient.post<RegisterResponse>("/auth/register", data);
  return rest.data;
};

export const login = async (data: LoginRequest) => {
  const rest = await apiClient.post<LoginResponse>("/auth/login", data);
  return rest.data;
};

export const logout = async () => {
  await apiClient.post("/auth/logout");
};
