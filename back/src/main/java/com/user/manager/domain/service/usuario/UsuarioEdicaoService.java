package com.user.manager.domain.service.usuario;

import com.user.manager.domain.model.usuario.Usuario;
import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioEdicaoDTO;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UsuarioEdicaoService {

    private final UsuarioRepository repository;

    public UsuarioEdicaoService(UsuarioRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public UsuarioRespostaDTO executar(Long idParaEditar, Long idQuemSolicitou, UsuarioEdicaoDTO dados) {

        Usuario solicitante = repository.findById(idQuemSolicitou)
            .orElseThrow(() -> new RuntimeException("Usuário solicitante não encontrado"));

        if (!solicitante.isAdmin()) {
            throw new RuntimeException("Acesso negado: Apenas administradores podem editar usuários.");
        }

        Usuario usuarioParaEditar = repository.findById(idParaEditar)
            .orElseThrow(() -> new RuntimeException("Usuário para editar não encontrado"));

        usuarioParaEditar.setNome(dados.nome());
        usuarioParaEditar.setAdmin(dados.admin());

        repository.save(usuarioParaEditar);
        
        return new UsuarioRespostaDTO(
            usuarioParaEditar.getId(), 
            usuarioParaEditar.getNome(), 
            usuarioParaEditar.getEmail(), 
            usuarioParaEditar.isAdmin()
        );
    }
}