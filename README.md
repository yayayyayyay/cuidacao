Alterações
- Adiciona a implementação de servidor e persistência SQLite da versão mais completa recebida.
- Inclui inicialização/sincronização do banco e estrutura SQL.
- Inclui autenticação, sessões, controle de acesso administrativo, registro e consulta de denúncias, histórico de status e notificações.
- Inclui validações de envio de fotos e testes automatizados.
- Adiciona requirements.txt e instruções de execução/teste presentes na versão de backend.
- Não inclui banco SQLite local, backups ou caches Python.
Como testar
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python server.py
Para criar um administrador local:
python server.py create-admin admin@exemplo.org
Base e destino
- Base: main
- Branch: backend/implementacao-funcional
- PR: backend/implementacao-funcional → main
Observação: revisar este PR antes de mesclar. A branch de interface será enviada separadamente, com base nesta branch.
