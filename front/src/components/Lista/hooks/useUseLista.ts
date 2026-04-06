import { useMemo } from 'react';

type LoggedUser = {
  id: number;
  nome: string;
  admin: boolean;
} | null;

export const useUserList = (currentUser: LoggedUser) => {
  const canEdit = useMemo(() => {
    return currentUser?.admin === true;
  }, [currentUser]);

  return { 
    canEdit 
  };
};