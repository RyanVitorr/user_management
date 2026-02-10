package com.user.manager.domain.service.usuario;

import com.user.manager.domain.repository.usuario.UsuarioRepository;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UsuarioListagemService {

    private final UsuarioRepository repository;

    public UsuarioListagemService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public List<UsuarioRespostaDTO> executar(boolean isSolicitanteAdmin) {
        return repository.findAll().stream()
                .map(u -> new UsuarioRespostaDTO(
                    u.getId(), 
                    u.getNome(), 
                    isSolicitanteAdmin ? u.getEmail() : "PROTEGIDO", // Regra do ADM
                    u.isAdmin()
                ))
                .collect(Collectors.toList());
    }
}
