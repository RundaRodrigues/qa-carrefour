# Desafio de Automação de Testes Mobile

Este projeto demonstra uma estrutura de automação de testes mobile utilizando **WebdriverIO**, **Appium** e **Mocha** para atender ao desafio do Banco Carrefour. A automação foi construída sobre a aplicação de demonstração `native-demo-app`, fornecida pelo WebdriverIO, e visa cobrir as principais funcionalidades de login, cadastro, navegação entre telas, preenchimento de formulários e validação de mensagens de erro.

## Estrutura do projeto

```
carrefour-mobile-tests/
├── package.json              # Dependências e scripts NPM
├── README.md                 # Este documento
├── .gitlab-ci.yml            # Pipeline de CI/CD
├── wdio.base.conf.js         # Configuração base para WebDriverIO
├── wdio.android.conf.js      # Configuração específica para execução em Android
├── wdio.ios.conf.js          # Configuração específica para execução em iOS
├── data/
│   └── users.json            # Conjunto de dados para testes data-driven
└── test/
    ├── pages/                # Objetos de página (Page Objects)
    │   ├── LoginPage.js
    │   ├── SignUpPage.js
    │   ├── HomePage.js
    │   ├── FormPage.js
    │   ├── NavigationPage.js
    │   └── ErrorPage.js
    └── specs/                # Especificações de teste (cenários)
        ├── login.spec.js
        ├── registration.spec.js
        ├── navigation.spec.js
        ├── form.spec.js
        └── dataDriven.spec.js
```

### Principais arquivos

- **package.json**: define as dependências (WebdriverIO, Appium, Mocha, Chai e Allure) e scripts de execução.
- **wdio.base.conf.js**: contém a configuração comum a todas as execuções, incluindo repórteres e serviços.
- **wdio.android.conf.js / wdio.ios.conf.js**: herdam da configuração base e definem as capacidades (capabilities) específicas para Android e iOS, respectivamente.
- **test/pages/**: Page Objects responsáveis por encapsular os seletores e ações de cada tela da aplicação. Isso facilita a manutenção e reutilização do código.
- **test/specs/**: arquivos de teste escritos em Mocha/Chai que implementam os cenários requeridos. Cada `describe` representa um agrupamento de cenários e cada `it` um caso de teste.
- **data/users.json**: fornece múltiplos conjuntos de dados (usuários) para parametrizar testes de cadastro (data-driven testing).

## Pré‑requisitos

* **Node.js** versão 18 ou superior
* **NPM** ou **Yarn**
* **Appium** instalado localmente (opcional, se utilizar emuladores locais)
* Emuladores Android/iOS configurados **ou** credenciais do BrowserStack para executar em dispositivos reais

### Instalação das dependências

No diretório `carrefour-mobile-tests`, execute:

```bash
npm install
```

## Execução dos testes

### Emulador Android

Certifique‑se de que o servidor Appium esteja em execução (`appium --relaxed-security`) e que um emulador Android esteja disponível. Em seguida execute:

```bash
npm run test:android
```

### Emulador iOS

Da mesma forma, certifique‑se de ter um simulador iOS configurado e execute:

```bash
npm run test:ios
```

### BrowserStack

Para executar em dispositivos reais via BrowserStack, defina as variáveis de ambiente `BROWSERSTACK_USERNAME` e `BROWSERSTACK_ACCESS_KEY` e adicione as capabilities correspondentes no arquivo de configuração (por exemplo `wdio.browserstack.conf.js`). Este repositório fornece uma estrutura pronta para que você adicione essas capacidades conforme necessidade.

### Relatórios

Todos os testes geram evidências através de:

* **Captura automática de screenshots** nas falhas, configurada no Allure reporter
* **Relatório Allure** gerado no diretório `allure-results` após a execução

Para transformar os resultados em um relatório HTML interativo, utilize:

```bash
npx allure generate allure-results --clean && npx allure open
```

## Pipeline CI/CD

O arquivo `.gitlab-ci.yml` configura um pipeline para instalar as dependências, executar os testes e publicar os relatórios. Você pode adaptar o job `test` para apontar para Android ou iOS, ou criar múltiplos jobs para cada plataforma. O pipeline assume a existência de um servidor Appium ou o uso de um serviço de nuvem configurado via variáveis de ambiente.

## Cobertura dos testes

Os 10 cenários de teste implementados cobrem:

| Cenário                        | Descrição |
|--------------------------------|-----------|
| Login válido                   | Verifica se o usuário consegue fazer login com credenciais válidas |
| Login inválido                 | Valida o tratamento de autenticação com dados incorretos |
| Cadastro com dados válidos     | Testa o processo de cadastro de novo usuário |
| Cadastro com dados inválidos   | Verifica mensagens de erro ao cadastrar dados incorretos |
| Navegação entre telas          | Garante que a navegação do menu principal funciona |
| Preenchimento de formulário    | Testa a inserção de dados em formulários e submissão |
| Mensagens de erro              | Valida a exibição de mensagens de erro em campos obrigatórios |
| Data‑driven cadastro           | Executa o cadastro usando múltiplos registros do arquivo `users.json` |
| Retorno à tela inicial         | Testa o fluxo de voltar (back) à tela inicial |
| Logout                         | Verifica se o usuário consegue deslogar e retorna à tela de login |

Fique à vontade para complementar ou ajustar os cenários de acordo com a evolução da aplicação.
