const { config } = require('./wdio.base.conf');
const { join } = require('path');

/**
 * Configurações para execução em simuladores iOS. Necessita de um Mac com Xcode
 * instalado ou um serviço em nuvem que suporte iOS. Ajuste os valores de
 * platformVersion e deviceName conforme sua instalação.
 */
config.port = 4723;

config.capabilities = [
    {
        platformName: 'iOS',
        'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '16',
        'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone Simulator',
        'appium:automationName': 'XCUITest',
        // Caminho para o arquivo .app ou .ipa. Sobrescreva com APP_PATH se necessário.
        'appium:app': process.env.APP_PATH || join(process.cwd(), 'app', 'ios', 'native-demo-app.app'),
        'appium:autoAcceptAlerts': true,
        'appium:newCommandTimeout': 240
    }
];

exports.config = config;