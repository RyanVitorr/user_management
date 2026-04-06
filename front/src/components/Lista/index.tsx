import React from 'react';
import type { UserListProps } from './types/userLista.types';
import { FilterButton } from '../FilterButton';

export const UserLista: React.FC<UserListProps> = ({ 
  users, 
  isLoading, 
  currentUser, 
  currentFilter,
  onEdit, 
  onLogout,
  onFetchAll,
  onFetchAdmins,
  onFetchCommon
}) => {
  const canEdit = currentUser?.admin === true;

  return (
    <div className="w-full h-[80vh] max-w-5xl bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col animate-in fade-in duration-500">
      
      {/* Cabeçalho */}
      <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Usuários Cadastrados</h1>
            <p className="text-sm text-slate-500">Gerencie os acessos e permissões do sistema.</p>
          </div>

          {/* Seletores de Filtro com o componente Global */}
          <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
            <FilterButton 
              active={currentFilter === 'all'} 
              onClick={onFetchAll} 
              label="Todos" 
            />
            <FilterButton 
              active={currentFilter === 'admins'} 
              onClick={onFetchAdmins} 
              label="Admins" 
            />
            <FilterButton 
              active={currentFilter === 'common'} 
              onClick={onFetchCommon} 
              label="Usuários" 
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          {isLoading && (
            <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
          )}

          {currentUser && (
            <div className="flex items-center gap-4 pl-6 border-l border-slate-100">
              <div className="text-right">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Bem-vindo</p>
                <p className="text-sm font-bold text-slate-700">{currentUser.nome}</p>
              </div>
              
              <button
                onClick={onLogout}
                className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all group flex items-center gap-2"
                title="Sair do sistema"
              >
                <span className="text-xs font-bold hidden group-hover:block px-1">Sair</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Área da tabela com scroll interno */}
      <div className="overflow-x-auto overflow-y-auto flex-1">
        <table className="w-full text-left border-collapse relative">
          <thead className="sticky top-0 bg-slate-50 z-10 shadow-sm">
            <tr className="text-slate-600 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">ID</th>
              <th className="px-6 py-4 font-semibold">Nome</th>
              <th className="px-6 py-4 font-semibold max-w-[100px] min-[650px]:max-w-none truncate">E-mail</th>
              <th className="px-6 py-4 font-semibold text-center">Status</th>
              {canEdit && <th className="px-6 py-4 font-semibold text-right">Ações</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="px-6 py-4 text-sm text-slate-400">#{user.id}</td>
                <td className="px-6 py-4 font-medium">{user.nome}</td>
                <td className="px-6 py-4 text-sm italic max-w-[100px] min-[650px]:max-w-none truncate">
                  {user.email || <span className="text-slate-300 font-light">Oculto (Requer ADM)</span>}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                    user.admin 
                      ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    {user.admin ? 'Administrador' : 'Usuário'}
                  </span>
                </td>
                
                {canEdit && (
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onEdit(user)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-sm"
                    >
                      Editar
                    </button>
                  </td>
                )}
              </tr>
            ))}
            
            {!isLoading && users.length === 0 && (
              <tr>
                <td colSpan={canEdit ? 5 : 4} className="px-6 py-10 text-center text-slate-400 font-light italic">
                  Nenhum usuário encontrado para este filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};