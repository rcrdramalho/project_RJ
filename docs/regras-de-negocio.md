# Regras de negócio

Fonte da verdade sobre como o jogo se comporta. **Toda mudança de comportamento começa aqui e só depois vai para o código.**

## Como mudar uma regra
1. Editar a regra e marcá-la como `[pendente]`, mantendo o comportamento atual descrito até o código mudar.
2. O usuário aprova o texto.
3. Alterar o código e conferir no navegador.
4. Deixar só o texto novo, tirar a marca e atualizar `problemas.md`, `roadmap.md` e o CHANGELOG quando couber.

Os códigos (RN-01...) são fixos: não renumerar nem reaproveitar. Regra nova recebe o próximo número livre.

As regras abaixo descrevem o jogo **como ele funciona hoje**. Se o código não cumprir uma regra, marcá-la com ⚠️ e registrar em [problemas.md](problemas.md).

## Bairro do dia
- **RN-01:** existe um bairro correto por data, igual para todos que jogam na mesma data.
- **RN-02:** participam os 164 bairros da cidade do Rio de Janeiro em `src/dados/bairros.json`.
- **RN-03:** os bairros seguem uma ordem embaralhada fixa, um por dia. Todos os 164 saem antes de qualquer um repetir, e a ordem recomeça a cada 164 dias.
- **RN-04:** o dia vira à meia-noite do aparelho do jogador, não no horário do Rio. Quem está jogando na virada continua com o mesmo bairro; ao sair e voltar para o jogo, ou recarregar, o bairro novo aparece, mesmo que a pessoa estivesse no modo infinito.

## Início da partida
- **RN-05:** a silhueta do bairro correto aparece em cor escura, no centro do mapa, desde o início, sem nome e sem mapa de fundo.
- **RN-06:** a partida do dia fica salva no navegador. Recarregar traz de volta os palpites, as tentativas, a dica aberta e o resultado; no dia seguinte começa uma partida nova. Se o navegador bloquear o armazenamento, o jogo funciona sem salvar.

## Palpites
- **RN-07:** o palpite é enviado pelo botão `Enviar` ou pela tecla Enter. Campo vazio é ignorado.
- **RN-08:** o nome precisa ser de um bairro da lista, completo. Acentos e maiúsculas não importam.
- **RN-09:** nome inválido mostra um aviso no lugar da lista de palpites e não conta tentativa.
- **RN-10:** todo palpite válido conta uma tentativa, inclusive o correto.
- **RN-11:** repetir um bairro é permitido e conta outra tentativa.
- **RN-12:** não há limite de tentativas nem derrota. Dá para desistir pulando (RN-39).

## Dicas após cada palpite
- **RN-13:** a distância é medida em km, em linha reta, entre os centros (centroides) dos dois bairros, e aparece com duas casas decimais.
- **RN-14:** a direção vai do bairro palpitado para o correto e combina norte/sul com leste/oeste (por exemplo, "nordeste"), com uma seta. Um eixo só entra se a diferença passar de 0,01 grau (cerca de 1 km); se nenhum passar, aparece "muito perto".
- **RN-15:** a faixa de proximidade segue a tabela:

  | Distância | Faixa |
  |---|---|
  | até 3 km | muito perto |
  | acima de 3 até 8 km | perto |
  | acima de 8 até 18 km | na região |
  | acima de 18 km | longe |

- **RN-16:** a faixa exibida é a do último palpite enviado.
- **RN-17:** o bairro palpitado é pintado no mapa conforme a distância, em uma escala contínua:

  | Distância | Cor |
  |---|---|
  | perto de 0 km | verde |
  | 12,5 km | amarelo |
  | 25 km ou mais | vermelho |

- **RN-18:** os palpites são listados do mais próximo ao mais distante, e o mais próximo é o "Melhor palpite".

## Ajudas
- **RN-19:** "Mostrar Regiões" exibe ou oculta as 9 regiões da cidade. O uso é livre e não tem custo. Cada região tem uma cor própria, e clicar nela mostra o nome.
- **RN-20:** o campo sugere bairros que contenham o texto digitado, sem diferenciar acentos nem maiúsculas.
- **RN-21:** clicar em um bairro já palpitado mostra o nome dele.
- **RN-28:** antes do primeiro palpite, a tela mostra três dicas curtas no lugar do placar e da legenda. Depois do primeiro palpite errado, uma frase explica a distância e a direção; ela some no palpite seguinte. Nenhuma dica abre sozinha por cima do jogo.

## Fim da partida
- **RN-22:** a partida é vencida quando o palpite é o bairro correto.
- **RN-23:** na vitória, o bairro fica verde, o mapa se aproxima dele, a mensagem "Parabéns" aparece por 4 segundos e a lista de palpites dá lugar ao resultado.
- **RN-24:** depois da vitória ou de pular, o campo e o botão `Enviar` ficam bloqueados até o dia seguinte.

## Compartilhamento
- **RN-25:** "Compartilhar progresso" pode ser usado a qualquer momento e copia um texto com o nome do jogo, o número de tentativas e o melhor palpite com a distância.
- **RN-26:** após a vitória, o texto também traz o nome do bairro. O resumo, portanto, revela a resposta do dia.
- **RN-27:** se a cópia falhar, o texto aparece em um alerta.

## Dica e pular
- **RN-38:** depois de 4 palpites, aparece o botão "Dica". Ele mostra a primeira letra de cada palavra do nome e um traço para cada letra restante (por exemplo, "P _ _ _ _  C _ _ _ _ _ _ _"). Vale para o bairro do dia e para o modo infinito, não conta tentativa e fica visível até o fim da partida.
- **RN-39:** no bairro do dia, com mais de 5 palpites (a partir do 6º), aparece o botão "Pular". Ele pede confirmação, mostra qual era o bairro e encerra a partida, sem celebração.
- **RN-40:** partida pulada não conta como acerto. Ela fica salva como a vitória (RN-06), bloqueia novos palpites até o dia seguinte (RN-24), e o texto compartilhado diz que o jogador pulou, sem citar o bairro.

## Modo infinito
- **RN-29:** o modo infinito é liberado quando a partida do dia termina, por acerto ou por pular. O botão "Jogar mais" aparece junto do resultado e continua disponível até o dia virar.
- **RN-30:** cada rodada sorteia um bairro ao acaso entre os 164, com a mesma chance para todos. Pode repetir, inclusive o bairro do dia.
- **RN-31:** a rodada segue as mesmas regras do jogo diário para silhueta, palpites, dicas, ajudas e acerto, também sem limite de tentativas. As dicas para iniciantes (RN-28) não aparecem.
- **RN-32:** ao acertar, o botão "Próximo bairro" começa outra rodada, com mapa, palpites e tentativas zerados.
- **RN-33:** no modo infinito, "Pular" está disponível desde o início da rodada, mostra qual era o bairro e oferece o próximo. Um bairro pulado não conta como descoberto.
- **RN-34:** a tela indica que é o modo infinito e mostra quantos bairros foram descobertos desde que o jogador entrou nele. Repetidos contam.
- **RN-35:** o modo infinito não altera a partida do dia. "Voltar ao bairro do dia" mostra o resultado diário de novo.
- **RN-36:** o modo infinito não é salvo. Recarregar volta ao resultado do dia, com "Jogar mais" disponível e a contagem zerada.
- **RN-37:** no modo infinito, compartilhar copia o nome do jogo, o modo e a quantidade de bairros descobertos, sem citar bairros.

## Instalar como app
- **RN-41:** o jogo pode ser instalado na tela inicial. Aberto por lá, aparece em tela cheia, sem a barra do navegador, com ícone e nome próprios. Continua precisando de internet.
- **RN-42:** o botão "Adicionar à tela inicial" aparece junto do resultado do bairro do dia, abaixo de "Jogar mais", e fica sempre na ajuda. Na tela do jogo, nunca aparece antes do fim da partida.
- **RN-43:** o que o botão faz depende do navegador:

  | Onde a pessoa está | O que acontece |
  |---|---|
  | Navegador que permite instalar pelo site (Chrome, Edge e Samsung Internet) | abre a confirmação de instalação do próprio navegador |
  | iPhone ou iPad | mostra o passo a passo: Compartilhar e "Adicionar à Tela de Início" |
  | Dentro do Instagram ou de outro app | explica como abrir no navegador, porque ali não dá para instalar |
  | Outros navegadores, ou se a confirmação não puder abrir | mostra a instrução para instalar pelo menu |

- **RN-44:** o botão não aparece para quem já abriu o jogo como app e some assim que a instalação termina.
- **RN-45:** ao acertar o bairro do dia, um convite para instalar abre sozinho quando a mensagem de parabéns termina. "Adicionar à tela inicial" segue a RN-43 e "Agora não" fecha. Ele abre uma vez por acerto: não aparece ao pular, no modo infinito, ao recarregar a página nem para quem já abriu o jogo como app.
