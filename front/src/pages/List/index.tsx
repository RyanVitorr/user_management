import React from 'react';
import { useList } from './hooks/useListaPage';
import { UserLista } from '../../components/Lista';
import { EditModal } from '../../components/EditModal';

export default function List() {
  const { 
    users, 
    isLoading, 
    isLogged, 
    isModalOpen, 
    selectedUser, 
    loggedUser,
    currentFilter,      
    handleOpenEdit, 
    handleCloseModal, 
    handleEditSave,
    handleLogout,
    handleGoToLogin,
    fetchAll,           
    fetchOnlyAdmins,    
    fetchOnlyCommon     
  } = useList();

  if (!isLogged) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 max-w-sm w-full text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
            🔒
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Acesso Restrito</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Parece que sua sessão expirou ou você ainda não realizou o login.
          </p>
          <button 
            onClick={handleGoToLogin}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-500/30 active:scale-95 transition-all"
          >
            Iniciar Sessão
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen w-screen bg-gray-50 p-4">
      <UserLista 
        users={users} 
        isLoading={isLoading} 
        currentUser={loggedUser}
        currentFilter={currentFilter}   
        onEdit={handleOpenEdit} 
        onLogout={handleLogout}
        onFetchAll={fetchAll}           
        onFetchAdmins={fetchOnlyAdmins} 
        onFetchCommon={fetchOnlyCommon} 
      />
      
      <EditModal 
        isOpen={isModalOpen} 
        user={selectedUser} 
        onClose={handleCloseModal} 
        onSave={handleEditSave} 
      />
    </div>
  );
}