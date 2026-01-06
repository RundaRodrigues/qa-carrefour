const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const SignUpPage = require('../pages/SignUpPage');
const HomePage = require('../pages/HomePage');

describe('Fluxo de Cadastro', () => {
    beforeEach(async () => {
        // Navega até a tela de cadastro partindo da Home
        await HomePage.returnHome();
        await HomePage.navigateToLogin();
        await LoginPage.goToSignUp();
    });

    it('deve cadastrar um novo usuário com dados válidos', async () => {
        const email = `usuario${Date.now()}@exemplo.com`;
        const password = '12345678';
        await SignUpPage.register(email, password);
        await driver.pause(500);
        // Valida se mensagem de sucesso é apresentada
        const successVisible = await SignUpPage.successMessage.isDisplayed().catch(() => false);
        expect(successVisible).to.be.true;
    });

    it('deve exibir erro ao tentar cadastrar com dados inválidos', async () => {
        // senha curta para gerar erro
        await SignUpPage.register('emailinvalido', '123');
        await driver.pause(500);
        const errorVisible = await SignUpPage.errorMessage.isDisplayed().catch(() => false);
        expect(errorVisible).to.be.true;
    });
});