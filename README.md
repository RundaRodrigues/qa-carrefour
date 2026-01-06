Banco Carrefour – Projetos de Automação de Testes

Este repositório reúne dois projetos distintos de automação de testes desenvolvidos para o desafio do Banco Carrefour. Cada projeto atende a requisitos específicos e está organizado em seu próprio diretório. A seguir você encontra uma visão geral de ambos.

1. Projeto de API (carrefour-api-tests)

O desafio de API descreve uma aplicação que gerencia informações de usuários e expõe uma API RESTful com as seguintes rotas: listagem de usuários (GET /users), criação (POST /users), consulta por ID (GET /users/{id}), atualização (PUT /users/{id}) e exclusão (DELETE /users/{id}). A autenticação é realizada via token JWT, e a API possui limites de requisições.

O projeto contém:

Testes automatizados em Java usando Rest Assured e JUnit 5 que cobrem 100 % dos endpoints mencionados.

Geração de relatórios de execução com Allure.

Pipeline de CI/CD configurado em .gitlab-ci.yml para executar os testes e publicar os relatórios como artefatos.

Documentação específica em carrefour-api-tests/README.md com instruções de configuração, execução e variáveis de ambiente.

2. Projeto Mobile (carrefour-mobile-tests)

Para o desafio mobile, o objetivo é criar 10 cenários de teste que cubram as principais funcionalidades do aplicativo de demonstração do WebDriverIO, incluindo login/cadastro, navegação entre telas, preenchimento de formulários e verificação de mensagens de erro. A estrutura deve utilizar o padrão Page Object e permitir testes com diferentes conjuntos de dados (data‑driven).

Principais características do projeto:

Testes escritos em JavaScript usando WebdriverIO, Appium, Mocha e Chai.

Capacidade de executar em emuladores Android e iOS, com exemplo de integração com o BrowserStack (opcional).

Captura automática de screenshots e geração de relatórios Allure.

Pipeline de CI/CD em .gitlab-ci.yml que instala dependências, executa os testes e armazena os relatórios.

Documentação detalhada no arquivo carrefour-mobile-tests/README.md, explicando como configurar o ambiente, rodar os testes e interpretar os resultados.

Como usar

Cada projeto é autossuficiente e pode ser utilizado separadamente. Consulte os README.md individuais em carrefour-api-tests e carrefour-mobile-tests para detalhes sobre pré‑requisitos, configuração, execução local, parametrização de dados e integração com CI/CD.

Se você deseja apenas explorar rapidamente os projetos, extraia o arquivo carrefour_test_solution.zip (ou clone o repositório) e siga as instruções de cada subdiretório. Ambos os projetos foram concebidos para servir como base e podem ser estendidos conforme a necessidade das aplicações reais.
