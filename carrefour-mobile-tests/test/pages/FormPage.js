class FormPage {
    /**
     * Seletores para a tela de formulários da aplicação.
     */
    get inputField() { return $('~input-field'); }
    get switchElement() { return $('~switch'); }
    get dropdown() { return $('~Dropdown'); }
    get dropdownOption() { return $('~appium is awesome'); }
    get submitButton() { return $('~button-Submit'); }
    get successMessage() { return $('~form-success-message'); }
    get errorMessage() { return $('~form-error-message'); }

    /**
     * Preenche o formulário com um texto, alterna o switch e seleciona a opção padrão.
     * @param {string} text Texto a ser inserido no campo de input
     */
    async completeForm(text) {
        await (await this.inputField).setValue(text);
        await (await this.switchElement).click();
        await (await this.dropdown).click();
        await (await this.dropdownOption).click();
        await (await this.submitButton).click();
    }
}

module.exports = new FormPage();