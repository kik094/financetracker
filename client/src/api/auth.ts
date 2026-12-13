import { request } from "./request";
import type { User } from "../types/user";

type LoginRequest = {
  email: string;
  password: string;
};

type LoginResponse = {
  user: User;
  token: string;
  message: string;
};

type RegisterResponse = {
  user: User;
  message: string;
};

type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

type MeResponse = {
  user: User;
};

const login = async (credentials: LoginRequest) => {
  const result = await request<LoginResponse>("/users/login", {
    method: "POST",
    body: credentials,
  });

  localStorage.setItem("token", result.token);

  return result.user;
};

const register = async (credentials: RegisterRequest) => {
  const result = await request<RegisterResponse>("/users/register", {
    method: "POST",
    body: credentials,
  });

  return result.user;
};

const getMe = async () => {
  const result = await request<MeResponse>("/users/me");

  return result.user;
};

export { login, register, getMe };
