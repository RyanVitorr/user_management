package com.user.manager.domain.service.usuario;

import com.user.manager.domain.model.Usuario;
import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioLoginDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UsuarioLoginService {

    private final UsuarioRepository repository;

    public UsuarioLoginService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public UsuarioRespostaDTO executar(UsuarioLoginDTO dados) {
        // 1. Busca o usuário no banco pelo e-mail
        Optional<Usuario> usuarioOpt = repository.findByEmail(dados.email());

        // 2. Verifica se o usuário existe e se a senha é igual
        // (Nota: Em produção usaríamos BCrypt para comparar hashes)
        if (usuarioOpt.isPresent() && usuarioOpt.get().getSenha().equals(dados.senha())) {
            Usuario u = usuarioOpt.get();
            
            // 3. Retorna o DTO de resposta (sem a senha)
            return new UsuarioRespostaDTO(
                u.getId(), 
                u.getNome(), 
                u.getEmail(), 
                u.isAdmin()
            );
        }

        // Retorna null se a autenticação falhar
        return null;
    }
}