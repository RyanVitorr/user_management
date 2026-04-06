import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CadastroFormData } from '../types/cadastroForm.types';

export const useCadastroForm = (onSubmit: (data: CadastroFormData) => void) => {
  const navigate = useNavigate();
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData) as unknown as CadastroFormData;
    
    const payload = { ...data, admin: false };
    
    onSubmit(payload as CadastroFormData);
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  return { handleSubmit, handleGoToLogin };
};