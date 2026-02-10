package com.user.manager.api.controller.usuario;

import com.user.manager.domain.service.usuario.UsuarioLoginService; // Verifique se a pasta é login ou usuario
import com.user.manager.dto.usuario.UsuarioLoginDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/login")
public class LoginController {

    private final UsuarioLoginService usuarioLoginService;

    public LoginController(UsuarioLoginService loginService) {
        this.usuarioLoginService = loginService;
    }

    @PostMapping
    public ResponseEntity<UsuarioRespostaDTO> logar(@RequestBody UsuarioLoginDTO dados) {
        UsuarioRespostaDTO resposta = usuarioLoginService.executar(dados);
        
        if (resposta != null) {
            return ResponseEntity.ok(resposta);
        }
        
        // Retorna 401 Unauthorized se as credenciais estiverem incorretas
        return ResponseEntity.status(401).build();
    }
}