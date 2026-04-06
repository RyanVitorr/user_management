export type User = {
  id: number;
  nome: string;
  email?: string;
  admin: boolean;
};

export type UserListProps = {
  users: User[];
  isLoading: boolean;
  currentUser: { id: number; nome: string; admin: boolean } | null;
  currentFilter: 'all' | 'admins' | 'common'; 
  onEdit: (user: User) => void;
  onLogout: () => void;
  onFetchAll: () => void;
  onFetchAdmins: () => void;
  onFetchCommon: () => void;
};