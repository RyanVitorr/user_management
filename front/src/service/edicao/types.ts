export type EditRequest = {
  nome: string;
  admin: boolean;
};

export type EditResponse = {
  id: number;
  nome: string;
  email: string;
  admin: boolean;
};