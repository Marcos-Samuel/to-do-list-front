import axios from "axios";
import type { UserFormTypes } from "../models/interfaces/forms/user.interface";
import type { IUser } from "../models/interfaces/api/user.interface";

export const api = axios.create({
  baseURL: "https://localhost:7021/api",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export const login = async (data: IUser) => {
  const response = await api.post(`/Login`, data);
  return response.data;
};

export const registerUser = async (data: UserFormTypes) => {
  const response = await api.post(`/User/register`, data);
  return response.data;
};
