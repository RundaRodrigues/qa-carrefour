const { expect } = require('chai');
const HomePage = require('../pages/HomePage');
const FormPage = require('../pages/FormPage');

describe('Preenchimento de formulários', () => {
    beforeEach(async () => {
        // Vai para a tela de formulários antes de cada teste
        await HomePage.returnHome();
        await HomePage.navigateToForms();
    });

    it('deve preencher o formulário corretamente e obter sucesso', async () => {
        await FormPage.completeForm('Teste de formulário');
        await driver.pause(500);
        const success = await FormPage.successMessage.isDisplayed().catch(() => false);
        expect(success).to.be.true;
    });

    it('deve exibir mensagem de erro ao enviar formulário sem preencher campos obrigatórios', async () => {
        // Não preenche campo de input nem seleciona opções, tenta apenas submeter
        await (await FormPage.submitButton).click();
        await driver.pause(500);
        const error = await FormPage.errorMessage.isDisplayed().catch(() => false);
        expect(error).to.be.true;
    });
});