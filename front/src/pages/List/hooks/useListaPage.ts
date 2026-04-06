import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { listService } from '../../../service/list/listService';
import { editService } from '../../../service/edicao/edicaoService';
import type { User } from '../../../components/Lista/types/userLista.types';
import type { EditRequest } from '../../../service/edicao/types';
import type { FilterType } from '../types/listPage.types';

export const useList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLogged, setIsLogged] = useState<boolean>(true);
  const [loggedUser, setLoggedUser] = useState<{ id: number; nome: string; admin: boolean } | null>(null);
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all'); 

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleFetchUsers = useCallback(async (filter: FilterType = 'all') => {
    const userData = localStorage.getItem('@UserApp:user');
    if (!userData) {
      setIsLogged(false);
      setIsLoading(false);
      return;
    }

    const parsedUser = JSON.parse(userData);
    setLoggedUser(parsedUser);
    setIsLoading(true);
    setCurrentFilter(filter); 

    try {
      let data;
      switch (filter) {
        case 'admins':
          data = await listService.buscarApenasAdmins(parsedUser.admin);
          break;
        case 'common':
          data = await listService.buscarApenasUsuarios(parsedUser.admin);
          break;
        default:
          data = await listService.buscarTodos(parsedUser.admin);
          break;
      }
      setUsers(data);
    } catch (error: any) {
      console.error("Erro ao carregar lista:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchOnlyAdmins = () => handleFetchUsers('admins');
  const fetchOnlyCommon = () => handleFetchUsers('common');
  const fetchAll = () => handleFetchUsers('all');

  useEffect(() => {
    handleFetchUsers();
  }, [handleFetchUsers]);

  const handleLogout = () => {
    localStorage.removeItem('@UserApp:user');
    navigate('/login');
  };

  const handleEditSave = async (id: number, data: EditRequest) => {
    try {
      await editService.executar(id, data);
      
      const userData = localStorage.getItem('@UserApp:user');
      if (userData) {
        const currentUser = JSON.parse(userData);
        if (currentUser.id === id) {
          const updatedLoggedUser = { ...currentUser, nome: data.nome, admin: data.admin };
          localStorage.setItem('@UserApp:user', JSON.stringify(updatedLoggedUser));
          setLoggedUser(updatedLoggedUser);
        }
      }

      alert('Dados atualizados com sucesso!');
      handleCloseModal();
      await handleFetchUsers(currentFilter); 
    } catch (error: any) {
      alert(error.message || 'Falha ao salvar as alterações.');
    }
  };

  const handleGoToLogin = () => navigate('/login');
  const handleOpenEdit = (user: User) => { setSelectedUser(user); setIsModalOpen(true); };
  const handleCloseModal = () => { setIsModalOpen(false); setSelectedUser(null); };

  return { 
    users, 
    isLoading, 
    isLogged, 
    isModalOpen, 
    selectedUser, 
    loggedUser,
    currentFilter, 
    handleLogout,
    handleOpenEdit, 
    handleCloseModal, 
    handleEditSave,
    handleGoToLogin,
    fetchAll,      
    fetchOnlyAdmins,
    fetchOnlyCommon  
  };
};