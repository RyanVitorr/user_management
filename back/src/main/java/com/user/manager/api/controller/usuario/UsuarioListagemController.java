package com.user.manager.api.controller.usuario;

import com.user.manager.domain.service.usuario.UsuarioListagemService;
import com.user.manager.dto.usuario.UsuarioRespostaDTO;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController // 1. Define que esta classe é um controlador de API REST.
@RequestMapping("/api/v1/usuarios")
public class UsuarioListagemController {

    private final UsuarioListagemService listagemService;

    // 3. Injeção do serviço de listagem que criamos antes.
    public UsuarioListagemController(UsuarioListagemService listagemService) {
        this.listagemService = listagemService;
    }

    @GetMapping // 4. Define que este método responde a requisições GET.
    public List<UsuarioRespostaDTO> listar(@RequestParam(defaultValue = "false") boolean isAdmin) {
        // 5. Chamamos o caso de uso de listagem passando se o solicitante é ADM ou não.
        return listagemService.executar(isAdmin);
    }

    @GetMapping("/admins")
    public List<UsuarioRespostaDTO> listarApenasAdmins(@RequestParam(defaultValue = "false") boolean isAdmin) {
        return listagemService.listarApenasAdmins(isAdmin);
    }

    @GetMapping("/comuns")
    public List<UsuarioRespostaDTO> listarApenasUsuarios(@RequestParam(defaultValue = "false") boolean isAdmin) {
        return listagemService.listarApenasUsuarios(isAdmin);
    }
}