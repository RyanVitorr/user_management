export type UserListItem = {
  id: number;
  nome: string;
  email?: string;
  admin: boolean;
};

export type ListState = {
  users: UserListItem[];
  isLoading: boolean;
};

export type FilterType = 'all' | 'admins' | 'common';