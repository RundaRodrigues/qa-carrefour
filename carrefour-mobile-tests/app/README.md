Os arquivos de aplicativo (.apk para Android e .app/.ipa para iOS) não estão incluídos neste repositório.

Crie as seguintes pastas e copie as builds correspondentes do `native-demo-app` para que os testes possam ser executados localmente:

```
app/
├── android/
│   └── native-demo-app.apk
└── ios/
    └── native-demo-app.app
```

A variável de ambiente `APP_PATH` pode ser utilizada para apontar para uma build personalizada.