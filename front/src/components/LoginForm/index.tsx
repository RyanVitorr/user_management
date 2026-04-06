import React from 'react';
import type { LoginFormProps } from './types/loginForm.types';
import { useLoginForm } from './hooks/useLoginForms';

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading }) => {
  const { handleSubmit, handleNavigateToCadastro } = useLoginForm(onSubmit);

  return (
    <div className="w-full px-4 flex justify-center"> {/* Container para garantir margem no mobile */}
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-[380px] min-h-[420px] p-8 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center gap-6"
      >
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Login</h2>
          <p className="text-sm text-slate-500">Entre com suas credenciais para acessar.</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Usuário ou E-mail</label>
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
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Autenticando...
              </span>
            ) : 'Entrar na Conta'}
          </button>
          <div className='w-full text-center text-sm text-slate-500 mt-2.5'>
            <p>Entre como ADMIN; Email: <span className="text-blue-600 ">admin@sistema.com</span> senha: <span className="text-blue-600 ">admin123</span></p>
          </div>
        </div>
        <div className='w-full text-center text-sm text-slate-500 mt-2.5'>
          <p>Não tem uma conta? <span className="text-blue-600 hover:text-blue-700 font-medium pointer" onClick={handleNavigateToCadastro}>Cadastre-se</span></p>
        </div>
      </form>
    </div>
  );
};