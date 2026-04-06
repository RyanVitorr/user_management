import type { LoginFormData } from "../../../components/LoginForm/types/loginForm.types";

export type LoginState = {
  user: {
    id: number;
    nome: string;
    email: string;
    admin: boolean;
  } | null;
  error: string | null;
};

// Reexportamos para facilitar o uso na página
export type { LoginFormData };