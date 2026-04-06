import React from 'react';
import type { CadastroFormProps } from './types/cadastroForm.types';
import { useCadastroForm } from './hooks/useCadastroForm';

export const CadastroForm: React.FC<CadastroFormProps> = ({ onSubmit, isLoading }) => {
  const { handleSubmit, handleGoToLogin } = useCadastroForm(onSubmit);

  return (
    <div className="w-full px-4 flex justify-center">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-[380px] p-8 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-6"
      >
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Criar Conta</h2>
          <p className="text-sm text-slate-500">Preencha os dados para se registrar.</p>
        </div>
        
        <div className="space-y-4">
          {/* Campo Nome de Usuário */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Usuário</label>
            <input
              name="nome"
              type="text"
              required
              placeholder="Seu nome completo"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">E-mail</label>
            <input
              name="email"
              type="email"
              required
              placeholder="exemplo@email.com"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Senha</label>
            <input
              name="senha"
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>
        </div>

        <div className='flex flex-col'>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all disabled:bg-slate-300"
          >
            {isLoading ? 'Criando Conta...' : 'Registrar'}
          </button>
          <div className='w-full text-center text-sm text-slate-500 mt-2.5'>
            <p>Já tem uma conta? <span className="text-blue-600 hover:text-blue-700 font-medium pointer" onClick={handleGoToLogin}>Faça login</span></p>
          </div>
        </div>

      </form>
    </div>
  );
};