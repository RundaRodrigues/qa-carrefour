class SignUpPage {
    /**
     * Elementos da tela de cadastro. Seletores baseados em accessibilityId.
     */
    get emailField() { return $('~input-email'); }
    get passwordField() { return $('~input-password'); }
    get repeatPasswordField() { return $('~input-repeat-password'); }
    get registerButton() { return $('~button-REGISTER'); }
    get successMessage() { return $('~signup-success-message'); }
    get errorMessage() { return $('~signup-error-message'); }

    /**
     * Preenche o formulário de cadastro e submete.
     * @param {string} email
     * @param {string} password
     */
    async register(email, password) {
        await (await this.emailField).setValue(email);
        await (await this.passwordField).setValue(password);
        await (await this.repeatPasswordField).setValue(password);
        await (await this.registerButton).click();
    }
}

module.exports = new SignUpPage();