# Resposta do candidato

## Parte 1 — Bug

### Como reproduzi

1. Criei um documento e adicionei dois participantes.
2. Enviei o documento para assinatura.
3. Simulei a assinatura do primeiro participante e depois a do segundo.
4. Consultei o documento e ele continuava com status `PENDING`.

### Causa identificada

O método `SignerRepository.findByDocumentId` retornava somente participantes com status `PENDING`. Depois da última assinatura, a consulta retornava uma lista vazia. Como o serviço também exige que a lista tenha pelo menos um item, a condição para concluir nunca era satisfeita.

### Correção realizada

Adicionei `findAllByDocumentId`, sem filtro de status, e passei a usá-lo ao verificar se todos os participantes concluíram a assinatura. A consulta legada filtrada foi preservada.

### Como validei

Executei `npm test` no backend: os 7 testes passaram. Também incluí um teste específico para dois participantes, que verifica a transição para `COMPLETED` após a segunda assinatura.

## Parte 2 — Cancelamento

### Solução implementada

- O enum `DocumentStatus` agora inclui `CANCELED`.
- A coluna opcional `canceledAt` foi adicionada ao modelo `Document` e à migration `20260824210000_add_cancel_status`.
- `POST /documents/:id/cancel` valida a existência do documento, permite apenas status `PENDING`, grava a data/hora atual e retorna o documento atualizado.
- A regra existente de assinatura exige status `PENDING`, portanto documentos cancelados não recebem novas assinaturas.
- A tela de detalhes exibe o botão de cancelamento apenas para documentos pendentes e atualiza o status após a operação.

### Decisões e observações

O cancelamento usa HTTP `404` para documento inexistente e `409` para transições inválidas, seguindo o padrão já usado pelo serviço. O cancelamento não altera os status dos participantes; ele apenas encerra o documento, preservando o histórico disponível. Foram adicionados testes para cancelamento válido, bloqueio de cancelamento de documento concluído e conclusão com dois participantes.

Durante a validação manual, requisições `POST` sem corpo retornavam `400` com a mensagem `Body cannot be empty when content-type is set to 'application/json'`. O frontend estava enviando `Content-Type: application/json` mesmo sem um corpo JSON. O helper de requisições foi ajustado para enviar esse header somente quando existe `body`; após a correção, o build do frontend passou.
