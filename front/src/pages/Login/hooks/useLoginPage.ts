import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginService } from '../../../service/login/loginService';
import type { LoginFormData } from '../types/loginPage.types';

export const useLogin = ()=> {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const userData = await loginService.executar(data);
      
      localStorage.setItem('@UserApp:user', JSON.stringify(userData));
      
      navigate('/lista');
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { handleLogin, isLoading };
};