# Minicurso — Automação Inteligente com n8n e Claude Code

Repositório de apoio. Cada módulo tem um workflow de checkpoint: se você se perder, importe o JSON do módulo e continue de onde a turma está.

```
workflows/   JSONs para importar no n8n
front/       interface web que consome o agente
dados/       programação do evento (usada por uma ferramenta do agente)
prompts/     prompts prontos para o AI Workflow Builder e o Claude Code
```

---

## Antes do minicurso (faça em casa, leva 10 minutos)

1. **Crie a conta no n8n Cloud** em https://n8n.io — o trial não pede cartão e já inclui uma cota de créditos de IA.
   Guarde a URL da sua instância: `https://SEU-NOME.app.n8n.cloud`.
2. **Crie seu bot no Telegram:** abra o app, fale com **@BotFather**, envie `/newbot`, escolha um nome e um usuário terminado em `bot`. Guarde o token que ele devolve.
3. **Instale o Telegram no celular e no computador** — você vai conversar com o próprio agente.
4. *(Opcional, trilha avançada)* Node.js 18+, Git e Claude Code. Sem isso você acompanha pela trilha B do Módulo 5, sem perder conteúdo.

> **Atenção com a cota:** o AI Workflow Builder consome créditos de IA da mesma cota do trial, e cada mensagem enviada a ele conta como uma interação. Não fique conversando com o builder fora dos exercícios.

---

## Como importar um workflow

No n8n: menu **⋯** no canto superior direito do canvas → **Import from File** → escolha o JSON.
Depois de importar, abra cada nó marcado em vermelho e selecione sua credencial.

---

## Módulo 0 — Checkpoint de ambiente

Importe `workflows/00-checkpoint.json`.

1. Abra o nó **Modelo de linguagem** e conecte sua credencial de LLM.
   No trial do n8n Cloud, escolha a opção de créditos gratuitos oferecida pelo próprio n8n.
2. Clique em **Execute workflow**.
3. Abra o nó **Resultado**. Se aparecer `ambiente: pronto`, você está liberado.

Deu erro? Chame um ministrante agora, não no módulo 3.

---

## Módulo 1 — Fundamentos

Você vai montar do zero. `workflows/01-fundamentos.json` é a resposta — só importe se ficar para trás.

O que praticar: adicionar nós, ler entrada e saída de cada nó no painel de execução, escrever uma expressão `{{ $json.campo }}`, e **quebrar de propósito** (troque a URL por uma inválida e leia o erro).

---

## Módulo 2 — Agente base

Importe `workflows/02-agente-base.json` ou monte junto com a turma.

1. Conecte a credencial no nó **Modelo de linguagem**.
2. Clique em **Chat** no rodapé do canvas e converse com o agente.
3. Leia o **system prompt** dentro do nó Agente e mude alguma coisa: a persona, o limite de frases, o escopo. Rode de novo.
4. Tente fazer o agente sair do escopo. Quando conseguir, ajuste o prompt para fechar a brecha.

Repare que a resposta vem como objeto (`resposta`, `categoria`, `precisa_humano`), não como texto solto. Isso é o **Structured Output Parser** — e é o que vai permitir integrar com software no Módulo 6.

---

## Módulo 3 — AI Workflow Builder

Use os prompts de `prompts/01-ai-workflow-builder.md`.

Regra do módulo: depois que o builder gerar o fluxo, **abra nó por nó** e liste o que está vazio, errado ou inventado. Gerar é a parte barata.

---

## Módulo 4 — Agente com ferramentas, no Telegram

São dois workflows. Importe o de chamados primeiro.

**Passo 1 — `workflows/04a-webhook-chamados.json`**

1. Importe e clique em **Save**.
2. **Ative** o workflow no botão do canto superior direito.
3. Abra o nó **Receber chamado**, copie a **Production URL**. Guarde: é o endereço da sua ferramenta de chamados.

**Passo 2 — `workflows/04-agente-com-tools.json`**

1. Importe.
2. Nó **Telegram Trigger** → crie a credencial com o token do BotFather.
3. Nó **Responder no Telegram** → use a mesma credencial.
4. Nó **Modelo de linguagem** → sua credencial de LLM.
5. Nó **registrar_chamado** → substitua `COLE_AQUI_A_URL_DE_PRODUCAO_DO_WORKFLOW_04a` pela URL do passo anterior.
6. Nó **consultar_programacao** → aponte para o `dados/programacao.json` do seu fork, ou deixe a URL do repositório original.
7. **Save** e **Active**.

Agora mande mensagem para o seu bot no Telegram:

| Pergunte | O que deve acontecer |
|---|---|
| "Que horas começa o minicurso de automação?" | usa `consultar_programacao` |
| "Quero reclamar do café" | usa `registrar_chamado` e devolve protocolo |
| "Me indica um filme?" | recusa, `categoria: fora_de_escopo` |

Abra o painel **Executions** e veja o caminho que o agente escolheu em cada caso. É aí que se aprende o que é um agente.

---

## Módulo 5 — Claude Code

Guia completo em `prompts/02-claude-code.md`.

**Trilha A (com Claude Code):** configure o servidor MCP `n8n-mcp` apontando para sua instância e peça alterações em linguagem natural.
**Trilha B (sem instalar nada):** peça o JSON do workflow em qualquer interface de chat e importe manualmente. O conceito é o mesmo — workflow é um artefato JSON versionável.

---

## Módulo 6 — Agente como API + front

**Passo 1 — `workflows/06-agente-webhook.json`**

1. Importe e repita as credenciais e a URL de chamados do Módulo 4.
2. **Save** e **Active**.
3. Nó **POST /agente** → copie a **Production URL**.

Teste pelo terminal:

```bash
curl -X POST "https://SUA-INSTANCIA.app.n8n.cloud/webhook/agente" \
  -H "Content-Type: application/json" \
  -d '{"mensagem":"Onde é o minicurso de automação?","sessao":"teste-1"}'
```

Resposta esperada:

```json
{ "resposta": "...", "categoria": "duvida", "precisa_humano": false }
```

**Passo 2 — front**

Abra `front/index.html` no navegador, cole a URL de produção no campo do topo e converse. Para não digitar toda vez, preencha a constante `WEBHOOK_URL` no início do `<script>`.

---

## Contrato da API

**Requisição** `POST /webhook/agente`

```json
{ "mensagem": "texto do participante", "sessao": "identificador de conversa" }
```

**Resposta** `200`

```json
{ "resposta": "string", "categoria": "duvida|inscricao|reclamacao|fora_de_escopo", "precisa_humano": true }
```

`sessao` é a chave da memória: mesma sessão, mesma conversa. Trocar a sessão zera o contexto.

---

## Quando der errado

| Sintoma | Causa quase sempre |
|---|---|
| Bot do Telegram não responde | Workflow não está **ativo** |
| Webhook devolve 404 | Você usou a **Test URL** em vez da **Production URL** |
| Front mostra "não foi possível alcançar o workflow" | Workflow inativo, URL errada, ou CORS — confira `allowedOrigins` no nó Webhook |
| Agente inventa horário | A tool `consultar_programacao` não foi chamada: a descrição dela está fraca ou a URL falhou |
| `registrar_chamado` falha | A URL do 04a não foi substituída, ou o workflow 04a não está ativo |
| Erro de parsing na saída | O modelo não respeitou o schema: reforce no system prompt que a saída é objeto |
| Nó aparece com versão diferente | Sua instância é mais nova que estes JSONs. Abra o nó, revise os campos e salve — o n8n migra sozinho |
| Créditos de IA acabaram | Cadastre uma credencial própria do provedor no nó Modelo de linguagem |

---

## Depois do minicurso

1. Troque a base de conhecimento do system prompt por um vector store de verdade (RAG com documentos seus).
2. Coloque autenticação por header no webhook antes de expor para qualquer pessoa.
3. Adicione um workflow com **Error Trigger** que avisa você quando uma execução falha.
4. Versione seus workflows: exporte os JSONs para um repositório Git.
