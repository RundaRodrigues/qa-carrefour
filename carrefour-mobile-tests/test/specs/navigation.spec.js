const { expect } = require('chai');
const HomePage = require('../pages/HomePage');

describe('Navegação entre telas', () => {
    before(async () => {
        // Certifica que estamos na Home ao início dos testes
        await HomePage.returnHome();
    });

    it('deve navegar para a tela de Forms e voltar para Home', async () => {
        await HomePage.navigateToForms();
        await driver.pause(500);
        // Aqui poderia validar algum elemento da tela de formulário, usamos apenas o submitButton como placeholder
        // Volta para tela inicial
        await HomePage.returnHome();
        await driver.pause(500);
        const homeVisible = await HomePage.homeTitle.isDisplayed().catch(() => false);
        expect(homeVisible).to.be.true;
    });

    it('deve navegar para a tela de Webview e voltar para Home', async () => {
        await HomePage.navigateToWebview();
        await driver.pause(500);
        // Para o Webview, poderíamos trocar de contexto e validar algo, aqui mantemos simples
        await HomePage.returnHome();
        await driver.pause(500);
        const homeVisible = await HomePage.homeTitle.isDisplayed().catch(() => false);
        expect(homeVisible).to.be.true;
    });
});