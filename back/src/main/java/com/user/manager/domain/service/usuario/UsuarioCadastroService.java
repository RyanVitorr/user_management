package com.user.manager.domain.service.usuario;

import com.user.manager.domain.model.Usuario;
import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioCadastroDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;

@Service
public class UsuarioCadastroService {

    private final UsuarioRepository repository;

    public UsuarioCadastroService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public UsuarioRespostaDTO executar(UsuarioCadastroDTO dados) {
        // Converte o DTO para a Entidade do banco
        Usuario novoUsuario = new Usuario();
        novoUsuario.setNome(dados.nome());
        novoUsuario.setEmail(dados.email());
        novoUsuario.setSenha(dados.senha()); // Em um projeto real, faríamos o hash aqui
        novoUsuario.setAdmin(dados.admin());

        // Salva no banco
        Usuario usuarioSalvo = repository.save(novoUsuario);

        // Retorna o DTO de resposta (Segurança: nunca expõe a senha do banco)
        return new UsuarioRespostaDTO(
            usuarioSalvo.getId(), 
            usuarioSalvo.getNome(), 
            usuarioSalvo.getEmail(), 
            usuarioSalvo.isAdmin()
        );
    }
}