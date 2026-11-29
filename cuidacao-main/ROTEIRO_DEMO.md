# Roteiro de apresentação — cuidAÇÃO

## Preparação

1. Instale as dependências e crie os dados fictícios:
   ```bash
   python3 -m pip install -r requirements.txt
   python3 server.py demo-seed
   python3 server.py
   ```
2. Para outra pessoa acompanhar na rede local, inicie com `HOST=0.0.0.0 PORT=8000 python3 server.py` e use o IPv4 do computador anfitrião. Não exponha o servidor à Internet.
3. Abra o site em uma janela e `/admin.html` em outra. Use os e-mails e senha demonstrativos documentados no README.

## Sequência sugerida

1. Mostre a página inicial e os módulos disponíveis.
2. Abra o mapa: demonstre pins, filtros e a troca entre mapa de ruas e satélite.
3. Entre como `demo.cidadao@example.test`; abra Denúncias e registre uma ocorrência com texto fictício e, se desejar, uma foto.
4. Mostre o protocolo, o status inicial, o histórico e a notificação recebida.
5. Na outra janela, entre como `demo.admin@example.test` e abra `/admin.html`.
6. Pesquise o protocolo, abra os detalhes e confira a foto ou a mensagem de ausência de anexo. Altere somente o status.
7. Volte à janela do cidadão, atualize a lista e mostre o novo status, o histórico e a notificação.
8. Explique que mapa/avaliações, mural e catálogo são demonstrativos; a participação no Farmácia Popular e o estoque não são verificados.

## Depois da apresentação

Encerre o servidor. Para remover os registros criados pelo seed, execute `python3 server.py demo-cleanup` com a mesma configuração de banco e diretório de fotos. O comando preserva dados alheios à demonstração e os 48 locais do mapa.
