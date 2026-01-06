class LoginPage {
    /**
     * Elementos da tela de login. Os seletores baseiam‑se em accessibilityId
     * utilizados pelo aplicativo `native-demo-app`. Ajuste conforme necessário.
     */
    get emailField() { return $('~input-email'); }
    get passwordField() { return $('~input-password'); }
    get loginButton() { return $('~button-LOGIN'); }
    get signupButton() { return $('~button-SIGN UP'); }
    get errorMessage() { return $('~login-error-message'); }
    get logoutButton() { return $('~button-LOGOUT'); }

    /**
     * Realiza o login com as credenciais informadas.
     * @param {string} email
     * @param {string} password
     */
    async login (email, password) {
        await (await this.emailField).setValue(email);
        await (await this.passwordField).setValue(password);
        await (await this.loginButton).click();
    }

    /**
     * Realiza o logout caso o botão esteja disponível.
     */
    async logout () {
        const button = await this.logoutButton;
        if (await button.isDisplayed()) {
            await button.click();
        }
    }

    /**
     * Navega para a tela de cadastro a partir da tela de login.
     */
    async goToSignUp() {
        await (await this.signupButton).click();
    }
}

module.exports = new LoginPage();