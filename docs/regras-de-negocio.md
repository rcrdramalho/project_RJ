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
- **RN-04:** o dia vira à meia-noite do aparelho do jogador, não no horário do Rio. Uma página já aberta mantém o bairro até ser recarregada.

## Início da partida
- **RN-05:** a silhueta do bairro correto aparece em cor escura, no centro do mapa, desde o início, sem nome e sem mapa de fundo.
- **RN-06:** a partida do dia fica salva no navegador. Recarregar traz de volta os palpites, as tentativas e o resultado; no dia seguinte começa uma partida nova. Se o navegador bloquear o armazenamento, o jogo funciona sem salvar.

## Palpites
- **RN-07:** o palpite é enviado pelo botão `Enviar` ou pela tecla Enter. Campo vazio é ignorado.
- **RN-08:** o nome precisa ser de um bairro da lista, completo. Acentos e maiúsculas não importam.
- **RN-09:** nome inválido mostra um aviso no lugar da lista de palpites e não conta tentativa.
- **RN-10:** todo palpite válido conta uma tentativa, inclusive o correto.
- **RN-11:** repetir um bairro é permitido e conta outra tentativa.
- **RN-12:** não há limite de tentativas nem derrota, e não há como desistir.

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

## Fim da partida
- **RN-22:** a partida é vencida quando o palpite é o bairro correto.
- **RN-23:** na vitória, o bairro fica verde, o mapa se aproxima dele, a mensagem "Parabéns" aparece por 4 segundos e a lista de palpites dá lugar ao resultado.
- **RN-24:** depois da vitória, o campo e o botão `Enviar` ficam bloqueados até o dia seguinte.

## Compartilhamento
- **RN-25:** "Compartilhar progresso" pode ser usado a qualquer momento e copia um texto com o nome do jogo, o número de tentativas e o melhor palpite com a distância.
- **RN-26:** após a vitória, o texto também traz o nome do bairro. O resumo, portanto, revela a resposta do dia.
- **RN-27:** se a cópia falhar, o texto aparece em um alerta.
