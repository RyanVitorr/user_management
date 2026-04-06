import { useState, useEffect } from 'react';
import type { User } from '../../Lista/types/userLista.types';
import type { EditRequest } from '../../../service/edicao/types';

export const useEditModal = (user: User | null, onSave: (id: number, data: EditRequest) => Promise<void>) => {
  const [nome, setNome] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      setNome(user.nome);
      setIsAdmin(user.admin);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) await onSave(user.id, { nome, admin: isAdmin });
  };

  return { nome, setNome, isAdmin, setIsAdmin, handleSubmit };
};