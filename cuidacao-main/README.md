# cuidAÇÃO — preparação do TCC

MVP de demonstração em Python, SQLite, HTML, CSS e JavaScript. O projeto não foi planejado nem dimensionado para produção comercial ou acesso público.

## 1. Requisitos e instalação

- Python 3.10 ou superior.
- Pillow, usada para verificar se as fotos são imagens decodificáveis e limitar suas dimensões.

Instale as dependências na pasta do projeto:

```bash
python3 -m pip install -r requirements.txt
```

O SQLite já faz parte da biblioteca padrão do Python; não requer instalação separada.

## 2. Banco de dados e cópias de segurança

O banco compartilhado padrão é `data/cuidacao.sqlite`. Na primeira inicialização, o servidor prepara as tabelas e sincroniza os 48 locais iniciais de `data/locations.json`.

Para usar um arquivo de banco diferente, defina `CUIDACAO_DB_PATH`. As imagens privadas ficam em `data/uploads/`; `CUIDACAO_UPLOAD_DIR` permite escolher outro diretório. Faça uma cópia do banco antes de restaurar ou editar dados manualmente. Os comandos de demonstração abaixo não apagam nem substituem contas ou dados que não foram criados por eles.

O app Android em [`mobile-app/`](./mobile-app/) usa este mesmo backend e banco SQLite. Na primeira inicialização após a atualização, o servidor acrescenta coordenadas opcionais às denúncias existentes sem substituir os registros.

## 3. Inicialização local

Por padrão, o site escuta somente no próprio computador:

```bash
python3 server.py
```

Abra <http://127.0.0.1:8000>. A porta pode ser alterada com `PORT`, por exemplo `PORT=8080 python3 server.py`.

### Acesso temporário na mesma rede local

Somente quando necessário para a apresentação, escute nas interfaces de rede locais:

```bash
HOST=0.0.0.0 PORT=8000 python3 server.py
```

No PowerShell:

```powershell
$env:HOST = "0.0.0.0"
$env:PORT = "8000"
python server.py
```

Descubra o IPv4 do computador que executa o servidor:

- Linux: `hostname -I` ou `ip -4 addr`.
- Windows: `ipconfig`; use o IPv4 do adaptador conectado à rede da apresentação.

No segundo computador ou celular conectado à mesma rede Wi-Fi, abra `http://IP-DO-COMPUTADOR:8000`, substituindo pelo endereço encontrado, por exemplo `http://192.168.1.25:8000`.

Se necessário, permita conexões TCP de entrada na porta escolhida **somente na rede privada/local**. No Linux com UFW, ajuste o intervalo abaixo para a sub-rede da rede e remova a regra ao terminar:

```bash
sudo ufw allow from 192.168.1.0/24 to any port 8000 proto tcp
sudo ufw delete allow from 192.168.1.0/24 to any port 8000 proto tcp
```

No Windows, permita Python ou a porta escolhida apenas em redes privadas. Não crie encaminhamento de porta no roteador e não exponha `0.0.0.0` à Internet. Encerre o servidor depois da apresentação.

## 4. Contas administrativas e de apresentação

Não há conta administrativa padrão. Para criar uma conta administrativa própria, o comando pergunta a senha sem exibi-la:

```bash
python3 server.py create-admin admin@exemplo.org
```

Depois, inicie o servidor e entre no site com a conta criada. O link para o painel aparece nas configurações da conta administrativa; o endereço direto é `/admin.html`. Um cidadão autenticado não pode consultar todas as denúncias nem alterar status.

### Gerar dados fictícios idempotentes

Em outro terminal, na mesma pasta e com o mesmo `CUIDACAO_DB_PATH`/`CUIDACAO_UPLOAD_DIR` que o servidor usará:

```bash
python3 server.py demo-seed
```

O comando cria contas, três protocolos de exemplo com categorias/status/históricos distintos, notificações e uma imagem PNG válida. Executá-lo novamente não duplica registros e não altera as senhas de contas que já existiam. Preserva os 48 locais do mapa.

As contas criadas por esse comando usam, somente para a apresentação:

| Perfil | E-mail | Senha |
|---|---|---|
| Administrador demonstrativo | `demo.admin@example.test` | `Cuidacao-demo-2026!` |
| Cidadã demonstrativa | `demo.cidadao@example.test` | `Cuidacao-demo-2026!` |
| Cidadão demonstrativo | `demo.cidadao2@example.test` | `Cuidacao-demo-2026!` |

Essas credenciais são públicas e inseguras por escolha; use-as apenas em uma cópia de demonstração isolada, nunca para dados reais ou para um servidor exposto. Para remover os dados de apresentação:

```bash
python3 server.py demo-cleanup
```

O comando remove apenas os protocolos/contas/foto que o seed de demonstração controla. Se alguém tiver criado outras denúncias numa conta de demonstração, a conta é preservada para não apagar esses registros.

## 5. Roteiro curto para apresentar

O passo a passo está em [ROTEIRO_DEMO.md](./ROTEIRO_DEMO.md). Em resumo: prepare os dados de demonstração, mostre a página inicial e o mapa, entre como cidadão, registre ou consulte um protocolo, entre como administrador em outra janela/dispositivo, atualize o status e volte à sessão do cidadão para mostrar o histórico atualizado.

## 6. Funcionalidades e estado atual

**Funcionando:** cadastro de cidadão, login/logout, sessão persistente no SQLite, senhas com scrypt, criação de administrador, separação de permissões, denúncias/protocolos, isolamento por usuário, histórico, notificações de denúncia, upload privado de fotos, painel com pesquisa/filtros/status e acesso administrativo controlado na rede local.

**Mapa:** satélite Esri é a camada inicial, com sobreposição de ruas/nomes e alternância para StreetMap. Pins, agrupamento e filtros continuam disponíveis; os 48 locais são mantidos no SQLite. As avaliações agregadas importadas e os dados de estabelecimentos são demonstrativos e precisam de confirmação independente.

**Demonstrativo/local:** mural comunitário, catálogo de medicamentos, notícias e dados iniciais do mapa. O mural é salvo no navegador desta instalação e não é compartilhado entre usuários. O catálogo não consulta estoques. A camada/busca Farmácia Popular usa dados demonstrativos do mapa e exibe que a participação não foi verificada; CEP pode localizar endereço via ViaCEP, não credenciamento.

**Não implementado:** verificação/recuperação de e-mail, notificações push, integração com estoque, serviço de publicação compartilhada da comunidade e implantação comercial. Confirme dados de endereços, serviços, horários, avaliações e programa antes de apresentá-los como oficiais.

### Aplicativo Android

O app Capacitor e os passos de configuração estão em [`mobile-app/README.md`](./mobile-app/README.md). Ele preserva este site e usa as contas, permissões e denúncias do SQLite atual. A compilação de APK requer uma API acessível por HTTPS; não é necessário migrar o banco para outro backend. As avaliações, o login Google e a importação OSM em tempo real do projeto de origem não estão conectados ao SQLite e permanecem indisponíveis no app.

## 7. Fotos, segurança e limitações

O servidor limita cada foto a 5 MB e verifica o formato real (JPEG, PNG ou WebP), decodificação e dimensões máximas de 5000 × 5000 pixels. Fotos são armazenadas fora dos arquivos públicos e só podem ser acessadas por quem registrou a denúncia ou por um administrador autorizado. Os testes usam banco e diretório temporários.

Sessões usam cookie `HttpOnly`, proteção CSRF e expiração; alterações administrativas são verificadas no servidor. Há um limite simples de três denúncias por conta em cinco minutos. O servidor de apresentação não é infraestrutura de produção: use somente dados fictícios, controle a rede local e não o disponibilize publicamente. Para dados reais, são necessários revisão de privacidade/LGPD, retenção, cópias de segurança e controles institucionais.

## 8. Testes

```bash
python3 -m unittest discover -s tests -v
```

Os testes cobrem cadastro/login/logout, CLI de administrador, permissões, limites de tentativas e envios, persistência após reiniciar o servidor, denúncias/históricos, filtros, privacidade, fotos válidas/inválidas, seed idempotente e preservação dos 48 locais.
