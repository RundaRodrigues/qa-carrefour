const HomePage = require('./HomePage');

/**
 * Página de navegação composta por métodos de alto nível que chamam as funções
 * de navegação do HomePage para mover entre diferentes telas.
 */
class NavigationPage {
    async toLogin() {
        await HomePage.navigateToLogin();
    }

    async toForms() {
        await HomePage.navigateToForms();
    }

    async toHome() {
        await HomePage.returnHome();
    }
}

module.exports = new NavigationPage();