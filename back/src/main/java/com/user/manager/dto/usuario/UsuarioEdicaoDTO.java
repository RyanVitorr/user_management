package com.user.manager.dto.usuario;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UsuarioEdicaoDTO(
    @NotBlank(message = "O nome não pode estar vazio") 
    String nome,
    
    @NotNull(message = "O status de admin deve ser definido")
    Boolean admin
) {}