import { LoginForm } from "../../components/LoginForm";
import { useLogin } from "./hooks/useLoginPage";

export default function Login() {
  const { handleLogin, isLoading } = useLogin();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
    </div>
  );
}