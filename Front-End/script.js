// Constantes de controle de tela
const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");
const goToRegister = document.getElementById("goToRegister");
const goToLogin = document.getElementById("goToLogin");
const authForm = document.getElementById("authForm");

// URL Base da sua API Java (Spring Boot)
const API_URL = "http://localhost:8080";

// Controla em qual modo a tela está ("login" ou "register")
let currentMode = "login";

// Função genérica para alternar a visibilidade da senha (olhinho)
function togglePassword(inputId, eyeOpenId, eyeClosedId) {
  const input = document.getElementById(inputId);
  const eyeOpen = document.getElementById(eyeOpenId);
  const eyeClosed = document.getElementById(eyeClosedId);

  if (input.type === "password") {
    input.type = "text";
    eyeOpen.classList.add("hidden");
    eyeClosed.classList.remove("hidden");
  } else {
    input.type = "password";
    eyeOpen.classList.remove("hidden");
    eyeClosed.classList.add("hidden");
  }
}

// Alternar para a tela de Cadastro
goToRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginSection.classList.add("hidden");
  registerSection.classList.remove("hidden");
  currentMode = "register";
});

// Alternar para a tela de Login
goToLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
  currentMode = "login";
});

// Evento de submissão do formulário unificado
authForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (currentMode === "login") {
    // === REQUISIÇÃO DE LOGIN ===
    const usuarioValue = document.getElementById("username").value;
    const senhaValue = document.getElementById("password").value;

    // Deve bater com o record DadosAutenticacao(String usuario, String senha)
    const dadosAutenticacao = {
      login: usuarioValue,
      senha: senhaValue
    };

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosAutenticacao)
      });

      if (response.ok) {
        const data = await response.json(); // Pega o record DadosTokenJWT (contendo o token)
        
        // Salva o token JWT de forma persistente no navegador
        localStorage.setItem("token", data.token);

        alert("Login efetuado com sucesso! Bem-vindo(a).");
        console.log("Seu Token JWT:", data.token);
        
        // Aqui você pode redirecionar para a página interna da sua aplicação:
        // window.location.href = "home.html";
      } else {
        const erroMsg = await response.text();
        alert(erroMsg || "Usuário ou senha incorretos.");
      }
    } catch (error) {
      console.error("Erro ao conectar no login:", error);
      alert("Não foi possível estabelecer conexão com o servidor Java.");
    }

  } else {
    // === REQUISIÇÃO DE CADASTRO ===
    const loginValue = document.getElementById("regUsername").value;
    const senhaValue = document.getElementById("regPassword").value;

    // Deve bater com o record DadosCadastroUsuario(String login, String senha)
    const dadosCadastro = {
      login: loginValue,
      senha: senhaValue
    };

    try {
      const response = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosCadastro)
      });

      if (response.ok) {
        alert("Cadastro realizado com sucesso!");
        
        // Limpa as caixas de texto e força o retorno para a tela de login
        authForm.reset();
        registerSection.classList.add("hidden");
        loginSection.classList.remove("hidden");
        currentMode = "login";
      } else {
        const erroMsg = await response.text();
        alert(erroMsg || "Erro ao realizar o cadastro.");
      }
    } catch (error) {
      console.error("Erro ao conectar no cadastro:", error);
      alert("Não foi possível estabelecer conexão com o servidor Java.");
    }
  }
});