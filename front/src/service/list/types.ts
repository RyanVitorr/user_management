export type UserListItem = {
  id: number;
  nome: string;
  email?: string; 
  admin: boolean;
};

export type ListResponse = UserListItem[];