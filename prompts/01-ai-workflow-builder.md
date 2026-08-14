# Prompt para o AI Workflow Builder

Cole o texto abaixo no AI Workflow Builder do n8n e revise cada nó criado.

```text
Crie um workflow didático para o IFTech 2026.

Entrada:
- Webhook POST no caminho iftech-2026.
- Corpo JSON com mensagem e sessao.
- Responder HTTP 400 quando um campo estiver ausente.

Processamento:
- Consultar a programação em:
  https://raw.githubusercontent.com/franciscovmn/iftech26/main/dados/programacao.json
- Enviar a pergunta e a programação para um AI Agent.
- Usar Google Gemini Chat Model.
- Manter memória por sessao.
- Limitar o agente a perguntas sobre programação, locais, ministrantes, inscrições e informações do IFTech 2026.
- Não inventar dados ausentes.

Saída:
- Structured Output Parser com resposta, categoria e precisa_humano.
- Categorias: programacao, inscricao, informacao_geral, reclamacao e fora_de_escopo.
- Responder pelo mesmo webhook em JSON.

Segurança:
- Não inclua chaves, tokens, IDs de credenciais ou e-mails reais.
- Use marcadores CONFIGURE_ nos recursos que dependem da instância.
- Deixe o workflow desativado.
- Organize o canvas e adicione notas explicando cada etapa.
```

Confira expressões, versões dos nós, credenciais e URLs antes de publicar.
