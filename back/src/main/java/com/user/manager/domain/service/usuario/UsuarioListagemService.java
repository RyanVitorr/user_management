package com.user.manager.domain.service.usuario;

import com.user.manager.domain.model.usuario.Usuario;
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
        return converterParaDTO(repository.findAll(), isSolicitanteAdmin);
    }

    public List<UsuarioRespostaDTO> listarApenasAdmins(boolean isSolicitanteAdmin) {
        return converterParaDTO(repository.findByAdminTrue(), isSolicitanteAdmin);
    }

    public List<UsuarioRespostaDTO> listarApenasUsuarios(boolean isSolicitanteAdmin) {
        return converterParaDTO(repository.findByAdminFalse(), isSolicitanteAdmin);
    }

    private List<UsuarioRespostaDTO> converterParaDTO(List<Usuario> usuarios, boolean isAdmin) {
        return usuarios.stream()
                .map(u -> new UsuarioRespostaDTO(
                        u.getId(), 
                        u.getNome(), 
                        isAdmin ? u.getEmail() : "PROTEGIDO", 
                        u.isAdmin()
                ))
                .collect(Collectors.toList());
    }
}
