import type { EditRequest, EditResponse } from "./types";

const API_URL = "http://localhost:8080/api/v1/edicao";

export const editService = {
  async executar(idParaEditar: number, dados: EditRequest): Promise<EditResponse> {
    // Recupera o ID do admin logado para autorização no back-end
    const storedUser = JSON.parse(localStorage.getItem('@UserApp:user') || '{}');
    const adminId = storedUser.id;

    if (!adminId) {
        throw new Error("Sessão inválida. Por favor, faça login novamente.");
    }

    const response = await fetch(`${API_URL}/${idParaEditar}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-ID": String(adminId) // Header customizado para validação no Java
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Falha ao editar usuário.");
    }

    return response.json();
  }
};