# Roadmap

Proposta de 27/12/2026, ainda não aprovada item a item. A ordem importa: estatísticas dependem do sorteio e da partida salva.

Antes de implementar um item, atualizar [regras-de-negocio.md](regras-de-negocio.md).

## 1. Base confiável
- [ ] Corrigir os itens de [problemas.md](problemas.md)
- [ ] Sorteio por lista embaralhada, passando pelos 164 bairros antes de repetir
- [ ] Virada do dia no horário do Rio (`America/Sao_Paulo`)
- [ ] Salvar a partida no navegador
- [ ] Testes de sorteio, distância e direção

## 2. Motivo para voltar
- [ ] Limite de 6 palpites, revelando a resposta no fim
- [ ] Sequência de dias, taxa de acerto e distribuição de tentativas
- [ ] Compartilhamento com emojis, sem revelar a resposta
- [ ] Contagem regressiva para o próximo bairro

## 3. Carregamento e conteúdo
- [ ] Coordenadas com 5 casas decimais (mapas de 2,26 MB para 0,68 MB comprimidos, em teste)
- [ ] Modo treino
- [ ] Curiosidade de cada bairro ao terminar

## Decisões em aberto
- Manter a silhueta no modo normal e criar um modo difícil sem ela?
- O limite será mesmo de 6 palpites?

## Fora do escopo por enquanto
Contas, ranking e backend.
