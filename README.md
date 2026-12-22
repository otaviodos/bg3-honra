# Guia do Modo Honra

[Guia publicado](https://otaviodos.github.io/bg3-honra/) · [Decisões do projeto](AGENTS.md)

## Continuar no Codex Cloud

Selecione o repositório `otaviodos/bg3-honra` e a branch `main`. Confira o commit de partida com `git log -1 --oneline`. Leia AGENTS.md antes de editar. O site é estático e não precisa de compilação. Para vê-lo localmente, abra index.html ou rode `python3 -m http.server 8000` na raiz.

## Onde editar

| Conteúdo em index.html | Referência |
| --- | --- |
| Itens, magias, talentos e habilidades | IT, SP, itens/ e magias/ |
| Passos e regras de combate | ACTS e RULES |
| Formação e progressão | PARTY, initialBuilds, prepSteps e buildScenes |
| Equipamento ao longo dos passos | itinerary e gearAt |
| Mapas e pontos | atlas, configureMaps, populateDetails e PARTSHOT |
| Caminhos | WALKS e drawWalks |

Os 50 trajetos estão no HTML. Cada entrada de WALKS guarda o nome e uma lista de linhas independentes com pares de coordenadas x, y em pixels da imagem original. O terceiro campo 1 indica rota manual. A origem é o canto superior esquerdo. É possível revisar as polilinhas existentes na nuvem. Recalcular a navegação a partir do jogo ou conferir novamente a localização diretamente nos pacotes requer a instalação local do BG3. Os arquivos do jogo e os dados pessoais dos jogadores ficam fora do projeto.

## Verificação

- `node checks/validar.cjs` funciona com Node.js 22 sem instalar dependências. Verifica os blocos de JavaScript, IDs, arquivos, referências e coordenadas.
- Para os testes de interface em Linux, rode `npm ci`, depois `npx playwright-core install --with-deps chromium` se o ambiente permitir instalar dependências do sistema. Com as bibliotecas já instaladas, basta `npx playwright-core install chromium`.
- Rode `npm run test:ui`. Para usar o Edge instalado no Windows PowerShell, defina `$env:BROWSER_CHANNEL='msedge'` antes. As capturas em checks/output ficam fora do Git.
- Verifique a interface em 390 e 1366 px, as fichas, os atalhos, as rotas e o equipamento atual. Ao alterar a quantidade de conteúdo intencionalmente, atualize os testes correspondentes.

## Estado de continuidade

A versão de referência do site é 7304b7d. O guia tem 82 passos, 55 itens, 109 entradas entre habilidades, magias e talentos, quatro símbolos de patronos e quatro mapas em alta resolução. Os arquivos hair, nightwalkers, adam_splint, harpers, coruscation, mental, sentinel, halberd, callous e silversword já existem em itens/ no formato PNG. A auditoria de arquivos não atesta a correspondência visual de cada ícone.

A revisão de apresentação ficou pausada para a migração. Quando solicitada, conferir visualmente os ícones, incorporar retratos dos companheiros com fonte e alternativa em caso de erro, e criar uma área de regras do guia separada das regras de combate. Usar as orientações de Frontend Design, Web Design Guidelines, UI/UX Pro Max e Impeccable, testando movimento reduzido e navegação no navegador. A página usa JavaScript nativo.
