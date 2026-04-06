package com.user.manager.config;

import com.user.manager.domain.model.usuario.Usuario;
import com.user.manager.domain.repository.usuario.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DatabaseSeeder implements CommandLineRunner {

    private final UsuarioRepository repository;

    public DatabaseSeeder(UsuarioRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Verifica se já existe algum administrador para não duplicar toda vez que iniciar
        if (!repository.existsByNome("admin")) {
            Usuario admin = new Usuario();
            admin.setNome("admin");
            admin.setEmail("admin@sistema.com");
            admin.setSenha("admin123"); // Em breve usaremos criptografia aqui
            admin.setAdmin(true); // Definindo acesso total

            repository.save(admin);
            
            System.out.println("--------------------------------------");
            System.out.println("USUÁRIO ADMINISTRADOR CRIADO COM SUCESSO");
            System.out.println("Login: admin@sistema.com | Senha: admin123");
            System.out.println("--------------------------------------");
        }
    }
}