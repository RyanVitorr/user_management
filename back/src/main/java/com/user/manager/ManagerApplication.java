package com.user.manager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication // 1. Ativa a configuração automática do Spring Boot.
public class ManagerApplication {
    public static void main(String[] args) {
        // 2. Inicia a aplicação.
        SpringApplication.run(ManagerApplication.class, args);
    }
}