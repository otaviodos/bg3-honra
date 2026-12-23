# Interface do Guia do Modo Honra

O guia deve funcionar com index.html aberto diretamente e no GitHub Pages. A prioridade é encontrar o próximo passo com uma mão, mesmo durante uma partida.

## Paleta e tipografia

| Uso | Valor |
|---|---|
| Fundo e superfícies | #111318 e #202126 |
| Divisores | #504638 |
| Texto e apoio | #f2e9d9 e #ccc2b1 |
| Ouro e títulos | #eac185 e #f9e8c8 |
| Pronto e atenção | #88e2ca e #ff9787 |
| Você, Karlach, Lae’zel, Shadowheart e Gale | #d9a94e, #e5553e, #9fc35a, #ad8fe3 e #7fa7d9 |
| Incomum, raro, muito raro e lendário | #a8db8e, #86ccff, #ddabff e #ffc46b |

Georgia com alternativa serifada nos títulos. Segoe UI com alternativa sem serifa no texto, base de 16 px, entrelinha de 1,5 e 1,65 nas instruções. Use a escala de 4, 8, 12, 16 e 24 px para os espaços. Reserve o brilho para foco, seleção e pontos de orientação.

## Componentes e estados

- O d20 e a contagem mostram o progresso. A barra de ferramentas reúne nível, filtros e próximo passo. O índice contém a busca e as duas áreas de regras.
- Cada passo separa conclusão, instruções, localização e itens obtidos. Mostre o nível em texto e preserve o estado expandido dos controles.
- Use o marcador de cor e o nome ao lado dos retratos. O protagonista usa a insígnia de Magia das Trevas. Em falha de imagem, mantenha a inicial. Nas fichas, use 52 px no título e 24 a 32 px nos seletores.
- Ícones de consulta usam 28 px, proporção preservada e texto visível. A raridade segue a descrição do item. Mostre a classificação por escrito nos detalhes.
- Nos mapas, preserve números, posição dos pontos, direção e trechos independentes. O retrato ocupa o interior do marcador de aliado. A ficha do ponto pode identificar outras pessoas.

## Interação e acessibilidade

Os detalhes abrem por foco, mouse ou toque. Mantenha o ponteiro livre para alcançar a referência e o botão de fechar. Tab entra nos controles do painel. Escape retorna ao conteúdo. Limite a altura a 75dvh e permita rolagem. Não mostre campos desconhecidos.

Dê nome acessível aos controles. Imagens que repetem o texto usam alt vazio. Use foco de 3 px em #ffdc99, texto ou símbolo além da cor e áreas de toque amplas. Respeite prefers-reduced-motion. As transições de cor duram 140 ms.

Até 850 px, o índice vira menu e os filtros ganham uma linha. Até 450 px, mantenha texto nos filtros compactos e retratos na seleção da ficha. Use consultas de contêiner nas fichas. Verifique 320, 390, 768, 1366 e 1920 px, inclusive nomes longos e diálogos rolados.

## Identidade dos atos e navegação

| Região | Emblema | Destaque | Fundo ativo | Metal |
|---|---|---|---|---|
| Os Ermos | Pinheiro | #9be7be | #204637 | #ffd391 |
| Terras Malsombradas | Lua | #d4baff | #3b305a | #c4dbff |
| Baldur’s Gate | Muralha | #ffb09d | #59292b | #ffd094 |

O ato visível define a paleta de toda a página via `body[data-region]`, incluindo índice, controles, painéis, mapas e diálogos. As paisagens locais em `temas/` decoram o fundo e as faixas dos atos. Preserve as cores de alerta e a arte original dos mapas. O cabeçalho usa o ato do próximo passo quando a rota ainda não entrou no campo de leitura. Mantenha o texto do número ativo em #101519 sobre o destaque. Não aplique a cor do tema aos retratos ou às raridades.

O dado representa os 82 passos da rota. Itens e regras têm contadores próprios. Cada um dos 20 triângulos corresponde a 5% e a face em curso mostra a fração já concluída. A porcentagem tem fundo escuro independente da cor do preenchimento.

Até 850 px, a barra inferior agrupa Buscar, Mapa, Grupo, Coletas e Equipamento. Reserve espaço para a área segura do aparelho. No desktop, mantenha o índice ao lado do conteúdo e o acesso a Equipamento na barra superior. Em todos os tamanhos, o índice expansível dos mapas permite localizar os destinos sem exigir precisão no toque.

## Passagem entre regiões

- Posicione o degradê na divisa da seção. No trajeto dos Ermos até as Terras Malsombradas, passe por verde, azul e violeta. Na chegada à cidade, use violeta, ameixa e cobre. As extremidades transparentes evitam cortes quando a página rola para trás.
- A faixa ocupa 210 svh, centralizada no início do ato, com extensão lateral via `border-image` para não alargar o documento. O título preserva a paisagem do próprio ato durante toda a rolagem.
- Ao cruzar 62% da altura de leitura, altere as cores das superfícies em até 680 ms e faça a sobreposição das paisagens em 720 ms. Com movimento reduzido, mantenha o degradê estático e dispense as animações.
- Os atalhos de Como conseguir usam o mesmo marcador da lista de destinos. Ao fechar um mapa aberto pelo roteiro, preserve a posição de leitura. O texto da ficha identifica a interação, o andar e o que recolher.

## Leitura durante o jogo

- Campanha e Guia completo formam um seletor de modo. Mostre a seleção em texto e cor com `aria-pressed`. Mantenha o nível visível e a mesma posição de leitura ao voltar de uma consulta.
- Na Campanha, mostre ato, número, objetivo, aviso de risco e instrução. No computador o mapa acompanha a leitura. Em telas pequenas dê prioridade ao texto, ao destino da instrução e à barra inferior. Evite que barras fixas cubram o destino de um atalho.
- Avançar muda a instrução. Concluir passo e avançar muda a rota. Mantenha a opção de desfazer e os atalhos de retorno. Nunca use o preenchimento do dado para premiar uma compra dispensada.
- Se deu errado abre a alternativa do passo ou da peça. Mostre o prazo, o próximo gesto e o efeito no restante do percurso. Use um controle expansível nativo com fonte acessível por toque e teclado. Não dependa de passar o mouse.
- Em Coletas, diferencie pendente, depois, dispensado e obtido com palavras. Desfazer ou abrir a ficha continua possível. A prévia de equipamento identifica o passo consultado e protege as caixas até a confirmação de edição.
