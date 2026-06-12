package com.matheus.loginapi.controller;

import com.matheus.loginapi.security.DadosTokenJWT;
import com.matheus.loginapi.security.TokenService;
import com.matheus.loginapi.usuario.DadosAutenticacao;
import com.matheus.loginapi.usuario.DadosCadastroUsuario;
import com.matheus.loginapi.usuario.Usuario;
import com.matheus.loginapi.usuario.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    @Autowired
    private UsuarioRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping
    public ResponseEntity cadastrar(@RequestBody DadosCadastroUsuario dados){

        if(repository.existsByLogin(dados.login())){
            return ResponseEntity
                    .badRequest()
                    .body("Já existe um usuário com esse login");
        }

        var senhaCriptografada = passwordEncoder.encode(dados.senha());

        var usuario = new Usuario();
        usuario.setLogin(dados.login());
        usuario.setSenha(senhaCriptografada);

        repository.save(usuario);

        return ResponseEntity.ok().build();
    }
}
