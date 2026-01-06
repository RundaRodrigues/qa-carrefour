# Desafio de Automação de Testes de API

Este projeto contém uma suíte de testes automatizados para a API de gestão de usuários descrita no desafio do Banco Carrefour. Os testes foram implementados utilizando **Rest Assured** e **JUnit 5** para exercitar todos os endpoints expostos pela aplicação, incluindo criação, leitura, atualização e exclusão de usuários. Os relatórios de execução são gerados via **Allure**, e um pipeline de CI/CD está definido para automatizar a execução dos testes.

## Estrutura do projeto

```
carrefour-api-tests/
├── pom.xml                # Configuração do Maven e dependências
├── README.md              # Este documento
├── .gitlab-ci.yml         # Pipeline de CI/CD
└── src/
    └── test/
        ├── java/
        │   └── com/
        │       └── carrefour/
        │           └── tests/
        │               ├── BaseTest.java
        │               └── UserApiTests.java
        └── resources/
            └── data/
                └── users-template.json # Exemplo de payload para criação de usuários
```

## Pré‑requisitos

Para rodar a suíte localmente você precisará de:

* **Java 11** ou superior
* **Maven 3.8** ou superior
* A API em execução ou acesso a uma API pública (por exemplo `https://serverest.dev`)
* Quando a API exigir autenticação, informe um usuário e senha válidos

## Configuração

A URL base e as credenciais de autenticação podem ser configuradas via variáveis de ambiente ou parâmetros de linha de comando. As propriedades disponíveis são:

| Variável / Propriedade | Descrição | Valor padrão |
|-----------------------|-----------|--------------|
| `BASE_URL` / `baseUrl` | URL base da API | `https://serverest.dev` |
| `API_EMAIL` / `email` | E‑mail válido para login (quando necessário) | n/d |
| `API_PASSWORD` / `password` | Senha correspondente ao e‑mail | n/d |

Exemplo de execução definindo todas as propriedades:

```bash
mvn clean test -DbaseUrl=https://sua-api.com -Demail=usuario@example.com -Dpassword=senha123
```

## Como executar os testes

Clone o repositório e, no diretório `carrefour-api-tests`, execute:

```bash
mvn clean test
```

Ao fim da execução será criado o diretório `allure-results` contendo os artefatos de execução.

Para gerar o relatório HTML do Allure, execute:

```bash
mvn allure:report
```

O relatório será gerado em `target/site/allure-maven-plugin/index.html` e pode ser aberto em um navegador para consultar detalhes de cada caso de teste, logs e métricas.

## Pipeline CI/CD

O arquivo `.gitlab-ci.yml` define um pipeline simples com dois estágios (`test` e `report`). O estágio `test` compila e executa os testes, armazenando os resultados do Allure como artefato. O estágio `report` gera o relatório HTML a partir desses resultados. Esse pipeline foi pensado para ser utilizado no GitLab CI/CD, mas pode ser adaptado para Jenkins, GitHub Actions ou outras plataformas.

## Cobertura dos testes

A suíte garante que todos os endpoints descritos no desafio sejam exercitados pelo menos uma vez:

* **GET `/users`** – lista todos os usuários
* **POST `/users`** – cria um novo usuário (os dados são gerados dinamicamente durante o teste)
* **GET `/users/{id}`** – obtém os dados do usuário criado
* **PUT `/users/{id}`** – atualiza as informações do usuário
* **DELETE `/users/{id}`** – remove o usuário criado

Caso a API forneça recursos adicionais como autenticação via token ou controle de taxa, os testes podem ser estendidos seguindo o mesmo padrão apresentado aqui.
