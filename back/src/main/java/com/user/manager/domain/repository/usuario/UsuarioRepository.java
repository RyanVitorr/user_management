package com.user.manager.domain.repository.usuario;

import org.springframework.data.jpa.repository.JpaRepository;
import com.user.manager.domain.model.usuario.Usuario;
import java.util.Optional;
import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    boolean existsByEmail(String email);
    boolean existsByNome(String nome);
    Optional<Usuario> findByEmail(String email);
    List<Usuario> findByAdminTrue();
    List<Usuario> findByAdminFalse();
}