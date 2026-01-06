const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

describe('Fluxo de Login', () => {
    beforeEach(async () => {
        // Garante que estamos na tela inicial e navegamos para a tela de login
        await HomePage.returnHome();
        await HomePage.navigateToLogin();
    });

    it('deve efetuar login com credenciais válidas', async () => {
        const email = process.env.TEST_EMAIL || 'demo@teste.com';
        const password = process.env.TEST_PASSWORD || 'demopassword';
        await LoginPage.login(email, password);
        // Aguarda breve momento para que a ação seja refletida
        await driver.pause(1000);
        // Se o login for bem sucedido, o botão de logout deve estar visível
        const logoutVisible = await LoginPage.logoutButton.isDisplayed().catch(() => false);
        expect(logoutVisible).to.be.true;
        await LoginPage.logout();
    });

    it('deve exibir mensagem de erro com credenciais inválidas', async () => {
        await LoginPage.login('usuario_invalido@example.com', 'senhaerrada');
        await driver.pause(500);
        const errorVisible = await LoginPage.errorMessage.isDisplayed().catch(() => false);
        expect(errorVisible).to.be.true;
    });

    it('deve permitir logout e retornar à tela de login', async () => {
        // Faz login válido
        const email = process.env.TEST_EMAIL || 'demo@teste.com';
        const password = process.env.TEST_PASSWORD || 'demopassword';
        await LoginPage.login(email, password);
        await driver.pause(1000);
        await LoginPage.logout();
        // Após logout, o botão de login deve estar visível novamente
        const loginVisible = await LoginPage.loginButton.isDisplayed();
        expect(loginVisible).to.be.true;
    });
});