import type { CadastroRequest, CadastroResponse } from "./types";

const API_URL = "http://localhost:8080/api/v1/cadastro";

export const cadastroService = {
  async executar(dados: CadastroRequest): Promise<CadastroResponse> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      // Aqui você pode tratar erros específicos vindos do Spring Boot
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Erro ao realizar o cadastro");
    }

    return response.json();
  }
};

