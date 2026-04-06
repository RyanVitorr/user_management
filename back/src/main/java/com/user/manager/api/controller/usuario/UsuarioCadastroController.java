package com.user.manager.api.controller.usuario; 

import com.user.manager.domain.service.usuario.UsuarioCadastroService;
import com.user.manager.dto.usuario.UsuarioCadastroDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cadastro")
public class UsuarioCadastroController {

    private final UsuarioCadastroService cadastroService;

    public UsuarioCadastroController(UsuarioCadastroService cadastroService) {
        this.cadastroService = cadastroService;
    }

    // No seu UsuarioCadastroController.java
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioRespostaDTO cadastrar(@Valid @RequestBody UsuarioCadastroDTO dados) { // Adicione @Valid aqui
        return cadastroService.executar(dados);
    }
}

