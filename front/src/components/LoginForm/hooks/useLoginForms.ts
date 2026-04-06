import type { FormEvent } from 'react';
import type { LoginFormData } from '../types/loginForm.types';
import { useNavigate } from 'react-router-dom';

export const useLoginForm = (onSubmit: (data: LoginFormData) => void) => {
  const navigate = useNavigate();
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData) as unknown as LoginFormData;
    
    onSubmit(data);
  };

  const handleNavigateToCadastro = () => {
    navigate('/cadastrar');
  };

  return { handleSubmit, handleNavigateToCadastro };
};