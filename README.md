# Login API

API REST desenvolvida para gerenciar autenticação de usuários através de login e cadastro.

O projeto foi criado com o objetivo de praticar conceitos de desenvolvimento Back-end utilizando Java e Spring Boot, incluindo criação de APIs REST, integração com banco de dados e autenticação de usuários.

---

# Tecnologias Utilizadas

* Java
* Spring Boot
* Spring Data JPA
* Spring Web
* MySQL
* Maven
* Postman
* Git e GitHub

---

# Funcionalidades

* Cadastro de usuários
* Login de usuários
* Validação de credenciais
* Persistência de dados em banco de dados
* API REST para integração com aplicações Front-end

---

# Endpoints Principais

## Cadastro de Usuário

POST /usuarios

Exemplo de Body:

```json
{
  "usuario": "Matheus",
  "senha": "123456"
}
```

---

## Login

POST /login

Exemplo de Body:

```json
{
  "usuario": "Matheus",
  "senha": "123456"
}
```

Resposta:

```json
{
  "mensagem": "Login realizado com sucesso"
}
```

---

# Banco de Dados

A aplicação utiliza o MySQL para armazenamento dos usuários cadastrados.

Exemplo de configuração no arquivo `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/loginapi
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

# Como Executar o Projeto

## 1 - Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/login-api.git
```

---

## 2 - Configurar o Banco de Dados

Crie um banco de dados MySQL:

```sql
CREATE DATABASE loginapi;
```

Atualize as credenciais do banco no arquivo:

```properties
src/main/resources/application.properties
```

---

## 3 - Executar a Aplicação

Pela IDE:

* IntelliJ IDEA
* Eclipse
* VS Code

Ou via Maven:

```bash
mvn spring-boot:run
```

A aplicação será iniciada em:

```txt
http://localhost:8080
```

---

# Testando a API

Ferramentas recomendadas:

* Postman
* Insomnia
* Thunder Client

Fluxo de teste:

1. Cadastrar um usuário
2. Realizar login
3. Verificar a resposta da API
4. Consumir os endpoints através do Front-end

---

# Estrutura do Projeto

```txt
src
 ├── controller
 ├── service
 ├── repository
 ├── model
 ├── dto
 └── config
```

---

# Integração Front-end

Esta API foi desenvolvida para integração com uma interface criada utilizando:

* HTML
* CSS
* JavaScript

A comunicação entre o Front-end e o Back-end é realizada através de requisições HTTP utilizando Fetch API.

---

# Objetivo do Projeto

Este projeto foi desenvolvido para fins educacionais e prática de desenvolvimento Full Stack, integrando uma API Java Spring Boot com uma interface web desenvolvida em HTML, CSS e JavaScript.

---

# Autor

Matheus Nascimento Guedes
