const { config } = require('./wdio.base.conf');
const { join } = require('path');

/**
 * Configurações para execução em dispositivos Android. Para utilizar um emulador
 * local, certifique-se de que o servidor Appium esteja rodando em localhost na
 * porta 4723. Você também pode definir as capabilities via variáveis de ambiente.
 */
config.port = 4723;

config.capabilities = [
    {
        platformName: 'Android',
        'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '13',
        'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
        'appium:automationName': 'UiAutomator2',
        // Caminho para o APK do native-demo-app. Você pode sobrescrever com APP_PATH.
        'appium:app': process.env.APP_PATH || join(process.cwd(), 'app', 'android', 'native-demo-app.apk'),
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 240
    }
];

exports.config = config;