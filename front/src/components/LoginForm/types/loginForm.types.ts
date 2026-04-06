export interface LoginFormData {
  email: string;
  senha: string;
}

export interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void;
  isLoading: boolean;
}