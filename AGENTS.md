# Guia do Modo Honra · Baldur’s Gate 3

## Trabalhar neste repositório

- O site público em https://otaviodos.github.io/bg3-honra/ usa a raiz de main. Alterações nessa branch publicam no GitHub Pages. Por preferência do responsável, confira o diff, teste e envie os commits diretamente para main, sem PR, salvo instrução em contrário.
- O aplicativo está em index.html com HTML, CSS e JS. Funciona direto no navegador e por GitHub Pages. Preserve os caminhos relativos, a capitalização dos arquivos e o funcionamento sem servidor de aplicação.
- Responda e escreva em português do Brasil. Priorize consultas rápidas durante o jogo, inclusive em telas de 320–390 px. Prefira poucas ações, alto contraste e controles de toque e teclado. Respeite a preferência por movimento reduzido.
- Rode node checks/validar.cjs na raiz. Consulte README.md para os testes de navegador. Arquivos locais, credenciais, capturas, saves e arquivos da instalação do jogo ficam fora do repositório.

## Decisões a preservar

- Mantenha os IDs salvos e as chaves de localStorage, incluindo bg3-honra-checklist. O progresso e o nível pertencem ao navegador de cada pessoa. Nunca substitua dados salvos por dados de teste. Considere migração se precisar mudar o formato.
- Dicas devem explicar como chegar e agir. Detalhe diálogos, pré-requisitos, alternativas e riscos irreversíveis quando se aplicarem. Use o resgate do Volo no passo a1-25 como referência. Diferencie as regras de jogo das regras editoriais do guia.
- Indique o nível recomendado e se o jogador pode avançar. O grupo começa com o protagonista, Lae’zel, Shadowheart e Gale. Karlach entra no lugar de Gale em a1-16. Preserve as cinco fichas de níveis 1–12, os 27 pontos, os bônus +2 e +1, as subclasses, as perícias, os truques e os talentos nas etapas corretas da classe.
- No reset inicial de Shadowheart, a tela do nível 1 não exige preparação. Oriente a preparar cinco magias no nível 2 e a substituir uma quando a seleção já vier cheia. A recomendação no nível 4 é Conjurador de Guerra. Diferencie magias preparadas, aprendidas e espaços para conjurar.
- Use os nomes do jogo em PT-BR. Exemplos já conferidos incluem Raio Traçante, Toque Necrótico, Ataque de Rasteira, Maestria Superior em Armas, Lâmina da Danação, Danação, Explosão Agonizante e Explosão Repulsora. Mantenha nomes em inglês para busca e referências.
- Equipamento deve refletir os itens marcados até o passo selecionado, com trocas de dono e reservas. Preserve links rápidos da Gamestegy, detalhes por toque e mouse e localização nos mapas.
- Preserve os mapas em alta resolução, zoom, arraste, tela cheia, pinos e rotas por trecho. Não reintroduza o ajuste manual de pinos na interface. Não ligue andares ou áreas diferentes por uma reta. Identifique trechos manuais aproximados. Use MapGenie, Wand, Gamestegy e BG3 Wiki para conferir referências.
- As instruções novas do usuário podem mudar estas decisões. Registre as revisões correspondentes aqui para manter a continuidade.

## Continuidade da revisão visual

- Consulte DESIGN.md, CHANGELOG.md e PENDENCIAS.md. Registre mudanças de decisão aqui e reflita o comportamento visível em Regras do guia. Mantenha Regras de ouro como checklist independente.
- Preserve também Taumaturgia e Conjurador de Guerra. Não confunda a progressão de classe com o nível total. Destaque recursos automáticos, escolhas, aprendizado, substituição, preparação, recarga e espaços apenas quando confirmados.
- Mantenha a chave bg3-honra-level e as chaves anteriores. Antes de mudar o equipamento, teste o passo a1-16 tanto pendente quanto concluído. Itens de missão ilustrados por ART não são aquisições do inventário.
- Leia checks/fontes.txt para acrescentar um termo. Confira o arquivo original na página da wiki e o resultado local. Não aprove capturas de tela nem ícones genéricos. O conjunto SKIP em checks/imagens.py exclui permanentemente os dez PNGs resolvidos da auditoria complementar. Não substitua arquivos corretos.
- O catálogo ART é gerado. Edite as fontes e execute python checks/imagens.py. Mantenha descrições verificadas em extraInfo. Preserve o fundo transparente, a proporção, a identificação por cor e as iniciais de contingência. O protagonista não tem rosto fixo.
- Além da validação e dos dois testes de interface, execute node checks/visual.cjs. Revise as capturas em checks/output, fora do Git. Registre as alterações no CHANGELOG.md e confira a publicação no GitHub Pages após o envio.
- Para missões de equipamento, registre início, requisitos, acesso, testes e consequências, retorno ao NPC e confirmação da compra ou recompensa. Diferencie vendedor, intermediário e doador. Mantenha o ID da caixa original quando a obtenção ocorrer mais tarde. Ao reorganizar instruções, confira os índices de itemRoutes, usados em Como conseguir, e atualize checks/visual.cjs.
- Preserve a preferência bg3-honra-hide-done (1 ou 0) independentemente da campanha. Abrir um passo oculto para consulta deve manter a preferência. Teste o contraste dos números sobre o fundo ativo de cada ato e os atalhos da barra móvel.
- Use mapGoals para explicar o andar e o acesso de destinos cujo interior compartilha um ponto no mapa. Evite coordenadas projetadas sem referência. O índice de destinos deve usar os mesmos dados que os marcadores e o roteiro.
- Preserve o degradê de rolagem nos dois limites de ato e o cabeçalho próprio de cada região. Execute também `node checks/temas.cjs` nos dois sentidos, inclusive com movimento reduzido.
- Cada aquisição deve ter um destino em `PARTSHOT` associado ao passo da caixa e à chave do item. Confira o acesso em `pickup` e os atalhos de `questMap`. Para uma missão com intermediários, abra cada destino a partir de Como conseguir. Diferencie o contato inicial, o local da coleta e o retorno.

## Campanha e recuperação

- Campanha mostra a primeira tarefa pendente. Guia completo permite consulta livre. Ambos usam os mesmos 82 passos e 156 caixas. Avançar a leitura não conclui o passo e concluir o passo não concede os itens. O percentual do dado conta apenas os passos.
- Preserve `bg3-honra-acompanhamento-v1` e a chave independente da auditoria `bg3-honra-v2-decisoes-94d23fa`. Uma instalação antiga sem preferências precisa retomar o progresso sem migração.
- A troca de a1-16 continua automática ao concluir o passo. Se o jogador usar a alternativa de manter Gale, preserve essa preferência até ele desfazê-la. Equipe somente peças marcadas. Itens do membro ausente ficam na reserva. Prévia de outro passo exige autorização explícita na própria interface para editar.
- Em `fallbackSteps` e `fallbackItems`, explique o que verificar, qual ação ainda é possível, quando se perde o acesso e como continuar. Ligue à fonte. Sinalize o que não foi confirmado. Nunca deduza morte, sucesso ou obtenção pelo avanço do roteiro.
- Preserve `transfers`, `collectionPoint` e os IDs i1-14 e i2-15 ao mudar a apresentação das botas de Omeluum e do escudo de Ketheric. Ajuste também `pinFor`, capítulos e momentos de combate ao editar a ordem das instruções.
- Teste `node checks/campanha.cjs` e `node checks/rollback.cjs` além dos testes anteriores. Consulte o procedimento de reversão no README. Mantenha a branch de recuperação no commit original.
