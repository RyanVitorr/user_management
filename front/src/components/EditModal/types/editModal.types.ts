import type { User } from "../../Lista/types/userLista.types";
import type { EditRequest } from "../../../service/edicao/types";

export type EditModalProps = {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onSave: (id: number, data: EditRequest) => Promise<void>; // Recebe a função do Hook da Página
};