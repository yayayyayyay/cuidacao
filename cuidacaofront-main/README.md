# cuidAÇÃO

Aplicação web simples em Python, SQLite, HTML, CSS e JavaScript, sem dependências Python externas.

## Executar localmente

```bash
python3 server.py
```

Abra <http://127.0.0.1:8000>. A primeira execução cria `data/cuidacao.sqlite`, prepara as tabelas e sincroniza os locais iniciais do mapa.

Para executar os testes:

```bash
python3 -m unittest discover -s tests -v
```

## Banco de dados

O SQLite `data/cuidacao.sqlite` é o banco compartilhado da aplicação. O mapa, as contas, as sessões, as denúncias, o histórico de status e as notificações usam tabelas separadas no mesmo arquivo. `data/locations.json` é a fonte de dados inicial dos locais; ela é sincronizada ao iniciar o servidor.

Faça cópias de segurança do banco antes de atualizações e guarde-as fora de diretórios públicos. Para usar outro caminho, defina `CUIDACAO_DB_PATH`. As fotos de denúncias ficam fora dos arquivos públicos em `data/uploads/` por padrão; `CUIDACAO_UPLOAD_DIR` permite apontar para outro diretório privado.

## Contas e administração

- Cadastro exige nome, e-mail, bairro e senha com pelo menos 12 caracteres. Senhas são armazenadas com scrypt; o navegador recebe apenas um cookie de sessão `HttpOnly` e um token CSRF.
- Não existe conta administrativa padrão. Crie uma conta localmente, com o servidor parado ou em uma sessão administrativa confiável:

  ```bash
  python3 server.py create-admin admin@exemplo.org
  ```

  O programa solicita a senha de forma interativa e não a grava no histórico do terminal.
- Acesse `/admin.html` depois de entrar com a conta administrativa. O painel permite pesquisar/filtrar denúncias e alterar somente o status; as mudanças ficam no histórico e geram notificação para quem registrou.
- Para publicar atrás de HTTPS, configure `PUBLIC_ORIGIN` com a origem pública completa (por exemplo `https://cuidacao.exemplo.org`). O cookie `Secure` é ativado quando a origem pública usa HTTPS. Em implantação, use HTTPS e restrinja o acesso ao servidor e aos backups.
- Recuperação de senha por e-mail não está implementada: não é enviado e-mail nem código de redefinição.

## Denúncias e privacidade

Denúncias são persistidas no SQLite e visíveis ao usuário que as registrou e à equipe administrativa. Fotos JPEG, PNG e WebP são armazenadas em diretório não público, com nomes aleatórios, e servidas apenas após autorização. O limite é 5 MB por imagem. A validação verifica assinatura/formato declarado básico; não substitui antivírus nem decodificação/otimização de imagem.

Antes de usar com dados reais, defina aviso de privacidade, base legal, retenção e exclusão de dados, processo de atendimento aos titulares, política de backups e controles de acesso compatíveis com a LGPD. O e-mail ainda não é verificado no cadastro. Não use dados pessoais reais neste estágio sem revisar esses requisitos.

## Funcionalidades e limitações atuais

- O mapa do próprio site mantém OpenStreetMap como camada inicial e permite alternar para satélite Esri com ruas e nomes sobrepostos. Pins, agrupamento, filtros e dados de avaliações agregadas estão no SQLite.
- Os 48 locais e seus horários, serviços, médias de avaliações e indicadores são dados iniciais/demonstrativos. Confirme endereços, serviços, horários, avaliações e participação no Farmácia Popular antes de tratá-los como oficiais. A busca por CEP consulta somente endereço via ViaCEP; ela não identifica nem confirma farmácias credenciadas.
- O catálogo de medicamentos é informativo e não consulta estoque. Alertas de reposição não estão disponíveis; notificações persistentes são usadas somente para recebimento/atualização de denúncias.
- O mural comunitário e partes da experiência de saúde ainda usam conteúdo demonstrativo no navegador; não devem ser considerados registros oficiais nem serviços integrados.
- OpenStreetMap, Esri, Leaflet, ViaCEP e fontes externas de tipografia dependem de internet.
