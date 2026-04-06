package com.user.manager.domain.service.usuario;

import com.user.manager.domain.model.usuario.Usuario;
import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioCadastroDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UsuarioCadastroService {

    private final UsuarioRepository repository;

    public UsuarioCadastroService(UsuarioRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public UsuarioRespostaDTO executar(UsuarioCadastroDTO dados) {
        if (repository.existsByEmail(dados.email())) {
            throw new RuntimeException("Este e-mail já está sendo utilizado por outra conta.");
        }

        Usuario novoUsuario = new Usuario();
        novoUsuario.setNome(dados.nome());
        novoUsuario.setEmail(dados.email());
        novoUsuario.setSenha(dados.senha()); // hash 
        novoUsuario.setAdmin(false); 

        repository.save(novoUsuario);

        return new UsuarioRespostaDTO(
            novoUsuario.getId(), 
            novoUsuario.getNome(), 
            novoUsuario.getEmail(), 
            novoUsuario.isAdmin()
        );
    }
}