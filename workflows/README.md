# Configuração dos workflows

Os exports públicos não levam credenciais nem identificadores da instância usada no minicurso. O n8n exibirá avisos até você preencher esses campos.

## Procedimento no n8n

1. Importe o JSON.
2. Abra cada nó com aviso.
3. No campo **Credential to connect with**, selecione uma credencial existente ou clique em **Create new credential**.
4. Troque os marcadores `CONFIGURE_`, `SELECIONE_`, `SEU_` e `SUA_`.
5. Salve e execute com dados de teste.
6. Confira a execução antes de publicar.

Guarde chaves e tokens no gerenciador de credenciais do n8n. Não cole esses valores em parâmetros, notas do canvas ou arquivos JSON.

Quando a credencial tiver sido removida do export, abra o nó indicado neste guia, clique no campo de credencial e escolha **Create new credential**. Preencha o token ou conclua a autorização OAuth na janela do provedor, salve a credencial e selecione-a no nó. Uma credencial salva no n8n pode ser reutilizada nos demais nós do mesmo serviço.

## Credenciais por workflow

| Workflow | Credenciais e configurações |
|---|---|
| Busca de vagas | App ID e App Key da Adzuna |
| Assistente IFTech por webhook | Google Gemini, Gmail, duas Data Tables e e-mail da organização |
| Assistência técnica pelo Telegram | Google Gemini, Telegram API, Google Calendar e duas Data Tables |
| Resumo semanal de e-mails | Google Gemini, Gmail e destinatário |
| Triagem de solicitações | Google Gemini e uma Data Table |

## Busca de vagas

Arquivo: `busca-vagas-adzuna.json`

Cadastre uma aplicação em `developer.adzuna.com`. Abra o nó `Buscar vagas` e troque:

- `SEU_APP_ID_ADZUNA` pelo App ID;
- `SUA_APP_KEY_ADZUNA` pela App Key.

O workflow envia esses valores como parâmetros da requisição. O n8n não cria uma credencial separada para esse exemplo.

## Assistente IFTech por webhook

Arquivo: `assistente-iftech-webhook.json`

### Google Gemini

Crie uma credencial do tipo **Google Gemini(PaLM) API** e selecione-a no nó `Google Gemini Chat Model`.

### Gmail

Crie uma credencial **Gmail OAuth2** e selecione-a no nó `Notificar Organização`. Troque `EMAIL_DA_ORGANIZACAO@EXEMPLO.COM` pelo endereço que receberá os chamados.

### Data Tables

Crie `atendimentos_iftech` com estas colunas:

| Coluna | Tipo |
|---|---|
| `recebido_em` | date |
| `sessao` | string |
| `mensagem` | string |
| `resposta` | string |
| `categoria` | string |
| `precisa_humano` | boolean |

Crie `chamados_iftech` com estas colunas:

| Coluna | Tipo |
|---|---|
| `protocolo` | string |
| `recebido_em` | date |
| `sessao` | string |
| `mensagem` | string |
| `categoria` | string |
| `status` | string |

Substitua os marcadores:

- `CONFIGURE_A_TABELA_ATENDIMENTOS_IFTECH`: selecione `atendimentos_iftech` no nó `Gravar Atendimento`;
- `CONFIGURE_A_TABELA_CHAMADOS_IFTECH`: selecione `chamados_iftech` nos nós `Inserir Chamado` e `Atualizar Chamado`.

O nó `consultar_programacao` usa o arquivo deste repositório. Quem importar o workflow de um fork deve trocar a URL pelo caminho do próprio fork.

Depois de publicar, copie a URL de produção do Webhook e cole-a no campo de `front/index.html`.

## Assistência técnica pelo Telegram

Arquivo: `assistencia-tecnica-telegram.json`

### Google Gemini

Crie uma credencial **Google Gemini(PaLM) API** e selecione-a no nó `Modelo Gemini`.

### Telegram

Crie o bot no `@BotFather` e copie o token. No n8n, crie uma credencial **Telegram API** e use-a nestes nós:

- `Receber Mensagem (Telegram)`;
- `Enviar Resposta (Telegram)`;
- `Aviso Somente Texto`.

### Google Calendar

Crie uma credencial **Google Calendar OAuth2 API**. Autorize a conta do profissional e selecione a credencial nos nós:

- `consultar_disponibilidade_agenda`;
- `criar_agendamento_calendario`.

Troque `SELECIONE_SEU_CALENDARIO` pelo calendário que receberá os atendimentos. Use o mesmo calendário nos dois nós.

### Data Tables

Crie `catalogo_servicos_demo`:

| Coluna | Tipo |
|---|---|
| `servico_id` | string |
| `nome` | string |
| `descricao` | string |
| `preco_referencia` | string |
| `prazo_referencia` | string |
| `ativo` | boolean |
| `observacao` | string |

Inclua ao menos um serviço ativo antes do teste.

Crie `solicitacoes_demo`:

| Coluna | Tipo |
|---|---|
| `protocolo` | string |
| `criado_em` | date |
| `chat_id` | string |
| `nome` | string |
| `equipamento` | string |
| `descricao_problema` | string |
| `categoria` | string |
| `urgencia` | string |
| `status` | string |
| `consentimento` | boolean |

Substitua os marcadores:

- `CONFIGURE_A_TABELA_CATALOGO_SERVICOS_DEMO`: selecione `catalogo_servicos_demo` no nó `consultar_servicos`;
- `CONFIGURE_A_TABELA_SOLICITACOES_DEMO`: selecione `solicitacoes_demo` nos nós `registrar_solicitacao` e `consultar_solicitacoes_recentes`.

## Resumo semanal de e-mails

Arquivo: `resumo-semanal-emails.json`

Crie e selecione:

- credencial **Gmail OAuth2** nos nós `Buscar emails da semana` e `Enviar resumo`;
- credencial **Google Gemini(PaLM) API** no nó `Resumir com Gemini`.

Troque `SEU_EMAIL@EXEMPLO.COM` pelo destinatário. Teste com o nó de envio pinado para evitar um disparo durante a configuração. Mantenha o workflow desativado até conferir o resumo.

## Triagem de solicitações

Arquivo: `triagem-inteligente-solicitacoes.json`

Crie uma credencial **Google Gemini(PaLM) API** e selecione-a no nó `Google Gemini Chat Model`.

Crie a Data Table `solicitacoes`:

| Coluna | Tipo |
|---|---|
| `nome` | string |
| `email` | string |
| `categoria` | string |
| `descricao` | string |
| `urgencia` | number |
| `sentimento` | string |
| `resumo` | string |
| `categoria_sugerida` | string |

Substitua `CONFIGURE_A_TABELA_SOLICITACOES` por `solicitacoes` nos nós `Gravar Solicitação (Alta)` e `Gravar Solicitação (Normal)`.

## Conferência antes de publicar

- Execute um caso que não grava dados.
- Teste cada operação de escrita uma vez.
- Confira Data Tables, mensagens, e-mails e eventos criados.
- Remova pin data usado nos testes.
- Exporte o JSON e procure chaves, tokens, e-mails e IDs internos antes do commit.
