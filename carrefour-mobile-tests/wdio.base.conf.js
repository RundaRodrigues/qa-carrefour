const { join } = require('path');

/**
 * Configuração base utilizada como ponto de partida para Android e iOS.
 * Define parâmetros comuns como timeouts, serviços e repórteres. As configurações
 * específicas de plataforma são definidas nos arquivos wdio.android.conf.js e
 * wdio.ios.conf.js.
 */
exports.config = {
    runner: 'local',
    specs: [
        './test/specs/**/*.js'
    ],
    maxInstances: 1,
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'],
    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    /**
     * Configuração global de hooks. Captura screenshot automaticamente
     * em caso de falha para facilitar a análise de problemas.
     */
    afterTest: async function (test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            await driver.saveScreenshot(`./allure-results/${test.title.replace(/\s+/g, '_')}.png`);
        }
    }
};