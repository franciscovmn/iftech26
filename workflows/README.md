# Configuração dos workflows

## Busca de vagas

No nó `Buscar vagas`, troque:

- `SEU_APP_ID_ADZUNA` pelo App ID da Adzuna;
- `SUA_APP_KEY_ADZUNA` pela chave da aplicação.

Evite publicar esses valores no repositório.

## Assistente IFTech por webhook

Configure:

- credencial Google Gemini;
- Data Tables indicadas por `CONFIGURE_A_TABELA_`;
- credencial Gmail e endereço da organização, caso use notificações;
- URL de `consultar_programacao` se estiver trabalhando em um fork.

Depois de publicar o workflow, copie a URL de produção do webhook para `front/index.html` ou cole-a no campo da página.

## Assistência técnica pelo Telegram

Configure:

- credencial Google Gemini;
- bot do Telegram nos três nós do Telegram;
- tabelas `catalogo_servicos_demo` e `solicitacoes_demo`;
- credencial Google Calendar e calendário profissional.

O agente consulta a disponibilidade antes de propor um horário. Ele cria o evento após uma confirmação em mensagem posterior.

## Resumo semanal de e-mails

Configure a credencial Gmail, a credencial Gemini e o destinatário `SEU_EMAIL@EXEMPLO.COM`. Mantenha o workflow desativado durante a configuração.

## Triagem de solicitações

Configure a credencial Gemini e as Data Tables marcadas por `CONFIGURE_A_TABELA_`. Teste o formulário antes de publicar.
