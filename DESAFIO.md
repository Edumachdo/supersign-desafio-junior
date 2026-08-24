# Desafio Técnico — Desenvolvedor(a) Júnior

Você recebeu uma aplicação simplificada de gerenciamento de documentos para assinatura digital. O projeto já possui funcionalidades implementadas e contém um problema reportado por um cliente.

## Parte 1 — Ticket de suporte

**Ticket #18472 — Documento não é concluído após assinatura**

**Descrição do cliente**

> Criei um documento com dois participantes. Ambos concluíram a assinatura, mas o documento continua aparecendo como `PENDING` na plataforma.

**Comportamento esperado**

Quando todos os participantes concluírem suas assinaturas, o documento deve mudar automaticamente para `COMPLETED`.

**Sua tarefa**

1. Reproduza o problema.
2. Identifique a causa.
3. Corrija o comportamento sem quebrar os demais fluxos.
4. Adicione, se possível, um teste automatizado que impeça a regressão.
5. Registre no arquivo `RESPOSTA.md` como reproduziu, qual era a causa e como validou a correção.

## Parte 2 — Nova funcionalidade: cancelamento

Precisamos permitir que um documento aguardando assinatura seja cancelado.

Implemente:

```http
POST /documents/:id/cancel
```

### Regras

- Somente documentos `PENDING` podem ser cancelados.
- Ao cancelar, o status deve passar para `CANCELED`.
- Deve ser registrada a data/hora em `canceledAt`.
- Um documento `COMPLETED` não pode ser cancelado.
- Um documento `CANCELED` não pode receber novas assinaturas.
- Operações inválidas devem retornar respostas HTTP apropriadas.
- A interface deve permitir cancelar um documento `PENDING` e apresentar o novo status ao usuário.

### Esperado na entrega

- Alterações de banco/migration necessárias.
- Endpoint e regra de negócio.
- Integração no frontend.
- Testes dos principais cenários.
- `RESPOSTA.md` com um breve resumo das decisões tomadas.

## Não faz parte do desafio

- Autenticação e permissões.
- Upload/assinatura real de PDFs.
- Disparo de e-mails ou WhatsApp.
- Deploy em nuvem.
- Pixel-perfect de frontend.

## Critérios de avaliação

- Investigação e correção do bug: 30 pontos
- Implementação da funcionalidade: 30 pontos
- Testes: 15 pontos
- Organização e qualidade do código: 10 pontos
- Tratamento de erros/regras de negócio: 10 pontos
- Documentação: 5 pontos

Não existe obrigação de reproduzir uma arquitetura específica. Soluções simples, legíveis e bem justificadas são preferíveis a complexidade desnecessária.
