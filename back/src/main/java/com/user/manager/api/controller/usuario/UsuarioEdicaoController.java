package com.user.manager.api.controller.usuario;

import com.user.manager.domain.service.usuario.UsuarioEdicaoService;
import com.user.manager.dto.usuario.UsuarioEdicaoDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/edicao")
public class UsuarioEdicaoController {

    private final UsuarioEdicaoService edicaoService;

    public UsuarioEdicaoController(UsuarioEdicaoService edicaoService) {
        this.edicaoService = edicaoService;
    }

    @PutMapping("/{id}")
    public UsuarioRespostaDTO editar(
        @PathVariable Long id, 
        @RequestHeader("X-Admin-ID") Long adminId, // Exemplo passando o ID do admin pelo header
        @Valid @RequestBody UsuarioEdicaoDTO dados
    ) {
        return edicaoService.executar(id, adminId, dados);
    }
}