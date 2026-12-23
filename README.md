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

## Manutenção visual

Consulte [o design](DESIGN.md), [o histórico](CHANGELOG.md) e [a auditoria com fontes](PENDENCIAS.md). A referência de partida é 4bf2454. O site usa arquivos locais e dispensa uma etapa de build.

Para atualizar o inventário, instale as dependências em seu ambiente Python com `python -m pip install requests Pillow` e execute `python checks/imagens.py`. A atualização consulta bg3.wiki. A navegação do guia não depende dessa conexão.

O script lê IT, SP e os termos cadastrados em checks/fontes.txt, no formato nome PT-BR, página inglesa e aliases separados por barra vertical, sob um cabeçalho de categoria. Mantenha uma entrada por elemento e revise novos nomes em prosa ao editar o roteiro. A seleção de termos é editorial. O script procura os termos no HTML, baixa somente arquivos faltantes e regenera ART, atlas/fontes.json quando há downloads e PENDENCIAS.md. O cache fica em checks/output/wiki. Confira as imagens e o diff antes de integrar. Os dez PNGs resolvidos estão excluídos da auditoria complementar.

Após os testes principais, execute `node checks/visual.cjs` para gerar capturas em 320, 390, 768, 1366 e 1920 px e verificar os recursos locais, os detalhes, a persistência do nível e as dimensões da interface. Use um contexto de teste separado de qualquer campanha real.

## Publicação

Confira o diff e envie os commits diretamente para `main` após os testes. O GitHub Pages serve a raiz. Verifique o conteúdo publicado com `node checks/test-walk.cjs https://otaviodos.github.io/bg3-honra/` e `node checks/test-equip.cjs https://otaviodos.github.io/bg3-honra/` depois que o deploy terminar.

### Verificar missões e transições

Execute `node checks/temas.cjs` para verificar as duas divisas nos dois sentidos pelo menu e pela rolagem. O teste também verifica a preferência de movimento reduzido. Para repetir no site publicado, acrescente a URL do guia ao comando.

A revisão das missões cruza os marcadores da Wand nos mapas [Ermos](https://wand.com/pt/maps/baldurs-gate-3/wilderness), [Terras Malsombradas](https://wand.com/pt/maps/baldurs-gate-3/shadow-cursed-lands) e [Baldur’s Gate](https://wand.com/pt/maps/baldurs-gate-3/baldurs-gate) com os locais e as interações da BG3 Wiki. Os pinos dos interiores devem indicar o piso ou o acesso quando o mapa não permite distingui-los. Consulte também as referências específicas de cada passo.

- [Kagha](https://bg3.wiki/wiki/Investigate_Kagha), [Necromancia de Thay](https://bg3.wiki/wiki/Necromancy_of_Thay) e [Forja de Adamantina](https://bg3.wiki/wiki/The_Adamantine_Forge)
- [Maldição das sombras](https://bg3.wiki/wiki/Lift_the_Shadow_Curse) e [Manopla de Shar](https://bg3.wiki/wiki/Gauntlet_of_Shar)
- [Cartas](https://bg3.wiki/wiki/Find_the_Missing_Letters), [brinquedos](https://bg3.wiki/wiki/Investigate_the_Suspicious_Toys), [templo](https://bg3.wiki/wiki/Solve_the_Open_Hand_Temple_Murders) e [posto sul](https://bg3.wiki/wiki/South_Span_Checkpoint)
- [Minsc](https://bg3.wiki/wiki/Aid_the_Underduke), [Esperança](https://bg3.wiki/wiki/Save_Hope), [Cazador](https://bg3.wiki/wiki/The_Pale_Elf), [assassinatos](https://bg3.wiki/wiki/Investigate_the_Murders) e [Orin](https://bg3.wiki/wiki/Get_Orin%27s_Netherstone)

## Campanha e Guia completo

[Campanha](https://otaviodos.github.io/bg3-honra/#campanha) acompanha uma instrução de cada vez. Use **Etapas** para rever o caminho, **Se deu errado** para conferir alternativas e **Concluir passo e avançar** para registrar o progresso. Se decidiu seguir sem um item, marque apenas o passo. Em **Coletas**, use **Depois** para voltar ao assunto ou **Dispensar** para tirar o item da lista aberta. Ambas as decisões podem ser desfeitas.

[Guia completo](https://otaviodos.github.io/bg3-honra/#guia) permite consultar o roteiro inteiro com as mesmas caixas. Abrir uma ficha, um mapa ou uma prévia de equipamento não muda o próximo passo. A prévia exige uma ação explícita para editar o inventário.

Os dados ficam no navegador. A chave `bg3-honra-acompanhamento-v1` guarda modo, posição de leitura, ingredientes, preferência por Gale e decisões de coleta. As caixas continuam em `bg3-honra-checklist`. O guia não lê o save do jogo. Antes de seguir uma alternativa, confirme no diário se a missão, o local e o personagem continuam disponíveis.

Execute também `node checks/campanha.cjs` e, com o histórico Git disponível, `node checks/rollback.cjs`. O primeiro aceita a URL publicada. O segundo alterna o HTML de 8ab4eb0 e o atual em uma origem isolada e confere as 156 caixas e as chaves de progresso. Não usa o perfil do jogador.

## Rollback da edição Campanha

A referência anterior ao modo Campanha é [rollback/antes-campanha-8ab4eb0](https://github.com/otaviodos/bg3-honra/tree/rollback/antes-campanha-8ab4eb0). Para trocar a apresentação pessoal, use **Guia completo**. Para restaurar o código anterior no Pages, com a árvore de trabalho limpa, reverta apenas os dois commits da implementação. O intervalo abaixo exclui a documentação de recuperação e as mudanças posteriores.

```sh
git switch main
git pull --ff-only origin main
git status --short
git revert --no-commit 8ab4eb0..c3b7e80d4104cb145d8a35cc68702ea2958992da
git diff --cached --stat
node checks/validar.cjs
npm ci
npm run test:ui
git commit -m "Restaure o guia anterior ao modo Campanha"
git push origin main
```

Se houver conflitos com alterações posteriores, revise-os antes de publicar ou cancele a reversão com `git revert --abort` durante a operação. Confira o Pages após o envio. A versão antiga ignora as preferências novas e continua lendo as mesmas caixas, o nível e Ocultar feitos. Não limpe o armazenamento do navegador.
