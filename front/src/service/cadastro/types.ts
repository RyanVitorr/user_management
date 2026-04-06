import type { CadastroFormData } from "../../components/CadastroForm/types/cadastroForm.types";

export type CadastroRequest = CadastroFormData;

export type CadastroResponse = {
  id: number;
  nome: string;
  email: string;
  admin: boolean;
};