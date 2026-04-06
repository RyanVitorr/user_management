package com.user.manager.domain.service.usuario;

import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioLoginDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;

@Service
public class UsuarioLoginService {

    private final UsuarioRepository repository;

    public UsuarioLoginService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public UsuarioRespostaDTO executar(UsuarioLoginDTO dados) {
        var usuario = repository.findByEmail(dados.email())
            .orElseThrow(() -> new RuntimeException("E-mail ou senha incorretos"));

        if (!usuario.getSenha().equals(dados.senha())) {
            throw new RuntimeException("E-mail ou senha incorretos");
        }

        return new UsuarioRespostaDTO(usuario.getId(), usuario.getNome(), usuario.getEmail(), usuario.isAdmin());
    }
}