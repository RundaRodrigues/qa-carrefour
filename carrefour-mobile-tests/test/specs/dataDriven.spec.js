const { expect } = require('chai');
const fs = require('fs');
const path = require('path');
const LoginPage = require('../pages/LoginPage');
const SignUpPage = require('../pages/SignUpPage');
const HomePage = require('../pages/HomePage');

// Carrega dados de usuários a partir do arquivo JSON
const users = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'users.json'), 'utf-8')
);

describe('Cadastro data‑driven', () => {
    beforeEach(async () => {
        await HomePage.returnHome();
        await HomePage.navigateToLogin();
        await LoginPage.goToSignUp();
    });

    users.forEach((user) => {
        it(`deve cadastrar usuário ${user.email}`, async () => {
            const uniqueEmail = `${user.email.split('@')[0]}+${Date.now()}@${user.email.split('@')[1]}`;
            await SignUpPage.register(uniqueEmail, user.password);
            await driver.pause(500);
            const success = await SignUpPage.successMessage.isDisplayed().catch(() => false);
            expect(success).to.be.true;
        });
    });
});