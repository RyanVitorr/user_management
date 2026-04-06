import { CadastroForm } from "../../components/CadastroForm";
import { useCadastro } from "./hooks/useCadastroPage";

export default function Cadastro() {
  const { handleCadastro, isLoading } = useCadastro();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <CadastroForm onSubmit={handleCadastro} isLoading={isLoading} />
    </div>
  );
}