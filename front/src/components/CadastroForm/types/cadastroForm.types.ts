export type CadastroFormData = {
  nome: string;
  email: string;
  senha: string;
  admin: boolean;
};

export type CadastroFormProps = {
  onSubmit: (data: CadastroFormData) => void;
  isLoading: boolean;
};