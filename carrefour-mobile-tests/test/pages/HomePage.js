class HomePage {
    /**
     * Elementos da tela inicial com base nos nomes das abas.
     */
    get loginTab() { return $('~Login'); }
    get formsTab() { return $('~Forms'); }
    get webviewTab() { return $('~Webview'); }
    get swipeTab() { return $('~Swipe'); }
    get dragTab() { return $('~Drag'); }
    get homeTab() { return $('~Home'); }
    get homeTitle() { return $('~Home-screen'); }

    async navigateToLogin() { await (await this.loginTab).click(); }
    async navigateToForms() { await (await this.formsTab).click(); }
    async navigateToWebview() { await (await this.webviewTab).click(); }
    async navigateToSwipe() { await (await this.swipeTab).click(); }
    async navigateToDrag() { await (await this.dragTab).click(); }
    async returnHome() { await (await this.homeTab).click(); }
}

module.exports = new HomePage();