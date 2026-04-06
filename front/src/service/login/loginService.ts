import type { LoginRequest, LoginResponse } from "./types";

const API_URL = "http://localhost:8080/api/v1/login";

export const loginService = {
  async executar(dados: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      // Caso o Spring retorne 401 Unauthorized ou 404
      if (response.status === 401) {
        throw new Error("E-mail ou senha incorretos.");
      }
      throw new Error("Falha na conexão com o servidor.");
    }

    return response.json();
  }
};