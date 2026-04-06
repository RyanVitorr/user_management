import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cadastroService } from '../../../service/cadastro/cadastroService';
import type { CadastroFormData } from '../types/cadastroPage.types';

export const useCadastro = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleCadastro = async (data: CadastroFormData) => {
    setIsLoading(true);
    try {
      await cadastroService.executar(data);
      
      alert('Usuário cadastrado com sucesso!');
      navigate('/login');
    } catch (error: any) {
      alert(error.message || 'Falha no cadastro.');
    } finally {
      setIsLoading(false);
    }
  };

  return { handleCadastro, isLoading };
};