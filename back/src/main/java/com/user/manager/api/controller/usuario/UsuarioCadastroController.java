package com.user.manager.api.controller.usuario; 

import com.user.manager.domain.service.usuario.UsuarioCadastroService;
import com.user.manager.dto.usuario.UsuarioCadastroDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/usuarios")
public class UsuarioCadastroController {

    private final UsuarioCadastroService cadastroService;

    public UsuarioCadastroController(UsuarioCadastroService cadastroService) {
        this.cadastroService = cadastroService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioRespostaDTO cadastrar(@RequestBody UsuarioCadastroDTO dados) {
        return cadastroService.executar(dados);
    }
}