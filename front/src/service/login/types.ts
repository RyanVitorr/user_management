import type { LoginFormData } from "../../components/LoginForm/types/loginForm.types";

export type LoginRequest = LoginFormData;

export type LoginResponse = {
  id: number;
  nome: string;
  email: string;
  admin: boolean;
};