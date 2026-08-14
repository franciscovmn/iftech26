# Minicurso IFTech 2026: agentes de IA, n8n e Claude Code

Francisco Viana Maia Neto e Victor Alexsander Véras Moreira usam estes arquivos no minicurso “O Novo Desenvolvedor: Criando Sistemas com Agentes de IA, n8n e Claude Code”.

## Estrutura

```text
dados/       programação do IFTech consumida pelo assistente
front/       interface web para o workflow com webhook
prompts/     roteiros para o AI Workflow Builder e o Claude Code
slides/      apresentação em HTML, PDF e PowerPoint
workflows/   exports sanitizados para importar no n8n
```

## Workflows

| Arquivo | Uso |
|---|---|
| `busca-vagas-adzuna.json` | Consulta vagas na API Adzuna e organiza os resultados. |
| `assistente-iftech-webhook.json` | Expõe um agente do IFTech por webhook para uso no front. |
| `assistencia-tecnica-telegram.json` | Demonstra atendimento humanizado, registro e agenda pelo Telegram. |
| `resumo-semanal-emails.json` | Compila mensagens do Gmail e produz um resumo com Gemini. |
| `triagem-inteligente-solicitacoes.json` | Classifica solicitações recebidas por formulário. |

Os exports não contêm credenciais. Campos com `CONFIGURE_`, `SELECIONE_`, `SEU_` ou `SUA_` exigem configuração após a importação.

Leia [workflows/README.md](workflows/README.md) antes de executar um workflow. O guia informa a credencial de cada nó, os campos substituídos e as colunas das Data Tables.

## Importar no n8n

1. Abra um workflow novo no n8n.
2. Use **Import from File** e selecione um JSON de `workflows/`.
3. Abra os nós com aviso e selecione suas credenciais.
4. Preencha os campos reservados indicados no canvas e no [guia dos workflows](workflows/README.md).
5. Execute com dados de teste antes de publicar.

Os agentes usam o Google Gemini. Cadastre uma credencial do Google Gemini API no n8n e escolha o modelo disponível na sua conta.

## Dados do IFTech

O assistente consulta:

```text
https://raw.githubusercontent.com/franciscovmn/iftech26/main/dados/programacao.json
```

Quem usar um fork deve trocar `franciscovmn/iftech26` pelo proprietário e repositório do fork no nó `consultar_programacao`.

## Interface web

Abra [front/index.html](front/index.html) no navegador e informe a URL de produção do workflow `assistente-iftech-webhook.json`. A página envia `mensagem` e `sessao` por POST e exibe a resposta estruturada.

## Apresentação

A pasta `slides/` contém:

- HTML autocontido para apresentar no navegador;
- PDF para leitura e compartilhamento;
- PowerPoint editável;
- código-fonte usado para gerar os slides.

Consulte [slides/README.md](slides/README.md) para os atalhos e instruções de geração.

## Segurança

Use credenciais do n8n em vez de chaves gravadas nos parâmetros. Revise o JSON exportado antes de enviar alterações. Os exemplos públicos usam marcadores no lugar de chaves, e-mails, calendários e IDs internos.
