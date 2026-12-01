# Aplicativo Android CuidAção

Este diretório contém a interface mobile e o projeto Capacitor. O backend continua sendo o `server.py` deste repositório, e os dados ficam no SQLite atual (`data/cuidacao.sqlite`); o backend Node.js e o `data.json` do projeto Android de origem não são usados.

## Preparar para desenvolvimento

Requisitos: Node.js 22+, npm, JDK e Android SDK/Studio.

```bash
npm install
npm run build:web
```

O build web gera os arquivos estáticos em `dist/`. Para gerar um APK funcional, configure a URL HTTPS pública do backend Python:

```bash
export CUIDACAO_API_BASE="https://api.seudominio.com"
npm run android:build:debug
```

O APK fica em `android/app/build/outputs/apk/debug/app-debug.apk`. Não use `http://` ou endereço localhost no APK: o app precisa alcançar o servidor por HTTPS.

## Configurar o backend

O backend precisa aceitar a origem do WebView Android. A origem padrão do Capacitor Android é `https://localhost`, já permitida pela configuração padrão do servidor. Se configurar `CUIDACAO_ALLOWED_ORIGINS`, inclua-a explicitamente, sem curinga:

```bash
CUIDACAO_ALLOWED_ORIGINS="https://localhost,capacitor://localhost"
```

Em hospedagem HTTPS, mantenha também `PUBLIC_ORIGIN` apontando para a origem pública do servidor, por exemplo `https://api.seudominio.com`. Use um host com HTTPS e armazenamento persistente para o SQLite e para `data/uploads/`; o servidor local de demonstração não é uma hospedagem de produção.

## Dados preservados e diferenças

O app usa as rotas existentes de locais, contas, denúncias e sessões. A autenticação mobile usa token de sessão no cabeçalho Bearer e token CSRF; as mesmas contas e permissões do site são usadas. Ao iniciar, o backend adiciona colunas opcionais de latitude/longitude em denúncias antigas sem apagar nem recriar registros.

As avaliações comunitárias, login Google e importação em tempo real do OpenStreetMap do projeto Android de origem não estão disponíveis no backend SQLite atual. As ações não são simuladas como persistidas: avaliações e importação informam que não estão habilitadas; o acesso é por e-mail e senha.
