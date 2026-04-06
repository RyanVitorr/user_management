import type { ListResponse } from "./types";

const API_URL = "http://localhost:8080/api/v1/usuarios";

export const listService = {
  async buscarTodos(isAdmin: boolean): Promise<ListResponse> {
    // A URL envia o parâmetro ?isAdmin=true ou false para o Controller
    const response = await fetch(`${API_URL}?isAdmin=${isAdmin}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Não foi possível carregar a lista de usuários.");
    }

    return response.json();
  },

  async buscarApenasAdmins(isAdmin: boolean): Promise<ListResponse> {
    const response = await fetch(`${API_URL}/admins?isAdmin=${isAdmin}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("Não foi possível carregar a lista de administradores.");
    }
    return response.json();
  },

  async buscarApenasUsuarios(isAdmin: boolean): Promise<ListResponse> {
    const response = await fetch(`${API_URL}/comuns?isAdmin=${isAdmin}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }); 
    if (!response.ok) {
      throw new Error("Não foi possível carregar a lista de usuários comuns.");
    }
    return response.json();
  },
}