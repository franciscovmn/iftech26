# Prompt para Claude Code com n8n MCP

Use este roteiro depois de conectar o Claude Code ao MCP da sua instância n8n.

```text
Inspecione o workflow antes de alterar qualquer item. Informe os nós, as conexões, as credenciais pelo nome e os recursos externos usados. Não leia nem exponha segredos.

Objetivo:
- construir ou revisar um agente de atendimento para assistência técnica;
- usar Google Gemini como modelo;
- atender pelo Telegram;
- consultar catálogo e solicitações em Data Tables;
- registrar solicitações após resumo e consentimento;
- consultar disponibilidade e criar eventos no Google Calendar após nova confirmação;
- manter memória por chat_id;
- retornar resposta estruturada.

Regras:
- preserve o workflow publicado até os testes terminarem;
- trabalhe em rascunho;
- não envie Telegram, e-mail ou convite durante os testes;
- use chats simulados e saídas pinadas;
- não crie registros nem eventos sem autorização;
- trate reenvios para evitar duplicidade;
- use America/Fortaleza em datas e horários;
- valide cada nó antes de conectá-lo;
- valide o workflow completo;
- apresente uma matriz de testes e aguarde autorização antes de publicar.

O atendimento deve acolher o cliente e entender a intenção antes de pedir equipamento. Reutilize dados da conversa e evite perguntas repetidas.
```
