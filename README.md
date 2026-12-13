# Inkor Estoque React

Sistema corporativo responsivo de estoque com Firebase Auth, Firestore em tempo real, bipagem automática, conferência diária, relatórios e backup.

## Rodar no VS Code

Requisitos: Node.js 20 ou 22 LTS e npm.

```bash
npm install
npm run dev
```

O projeto já inclui um `.env` local compatível com o Firebase do sistema original. O arquivo está ignorado pelo Git; ao publicar o repositório, cadastre as mesmas variáveis do `.env.example` no serviço de deploy.

## Regra principal de bipagem

Na tela **Bipagem**, Entrada começa selecionada. O operador escolhe a quantidade por leitura (livre ou pelos atalhos 10, 100, 500 e 1.000). Cada código válido seguido de Enter executa uma transação atômica em `estoque/base`, adiciona ou remove a quantidade escolhida, registra saldo anterior/posterior e usuário autenticado, apresenta feedback visual/sonoro e devolve o foco ao leitor. Código desconhecido não altera a base.

Em **Estoque Atual**, cada material pode ser aberto diretamente para edição ou excluído após confirmação. Em **Conferência**, o sistema sugere três materiais por dia, priorizando atividade recente e tempo sem contagem; cada sugestão pode ser conferida ou revisada no mesmo fluxo.

Antes de bipar, o operador informa seu nome. O último nome fica salvo somente no dispositivo para agilizar o próximo uso; cada movimento recebe uma cópia do responsável informado. Alterar o operador afeta apenas os próximos bipes e não modifica o histórico anterior. Relatórios permitem visualizar e filtrar por responsável.

## O que foi preservado e melhorado

| Área | Preservado do original | Reescrito/melhorado |
| --- | --- | --- |
| Login | Firebase Auth, sem cadastro público | Contexto React e proteção antes da leitura |
| Dados | Documento `estoque/base` e arrays `items`, `movements`, `conferences` | Listener central, normalização e transações |
| Dashboard | KPIs, alertas e gráficos | Recharts lazy-loaded, skeletons e layout Inkor |
| Estoque | Busca, filtros, ordenação e status | Tabela responsiva e status crítico separado |
| Impressão | — | Impressão do estoque filtrado em A4 horizontal, com cabeçalho, data e totais |
| Movimentação | Entrada, saída, ajuste e histórico | Fluxo automático ±10 + formulário avançado |
| Itens | Cadastro/edição por código e mesmos campos | Formulário controlado, diálogo e componentes |
| Conferência | Uma conferência por item/data e ajuste automático | Operação transacional e identificação do usuário |
| Relatórios | Período, tipo, item, CSV e divergências | Exportação UTF-8 e filtros reativos |
| Configurações | Backup/restauração JSON e exportação CSV | Backup vazio bloqueado; exemplos e exclusão total removidos |

## Proteções do estoque

- O aplicativo não cria uma base vazia quando o documento do Firestore não é encontrado.
- Gravações ficam bloqueadas enquanto o dispositivo estiver offline.
- Uma operação não pode substituir uma base que contém produtos por uma lista vazia.
- A restauração aceita somente backups com produtos e pede confirmação mostrando a quantidade.
- O cabeçalho informa claramente se o sistema está online ou offline.

## Segurança do Firestore

Publique o conteúdo de `firestore.rules`. A regra permite acesso a `/estoque/**` somente quando `request.auth != null` e nega o restante. O app aguarda `onAuthStateChanged` antes de assinar a base, evitando o problema anterior de acessar o Firestore antes de o login estar pronto.

> Atenção: a arquitetura foi mantida compatível com o documento único original. Transações evitam colisões nas bipagens, mas o Firestore limita documentos a 1 MiB. Quando o histórico crescer, migre `movements` e `conferences` para subcoleções (Issue futura recomendada).

## Qualidade e testes

```bash
npm run lint          # Biome + contrato arquitetural
npm run deadcode      # Knip
npm test              # Vitest + cobertura
npm run test:e2e      # Playwright desktop e celular
npm run mutation      # Stryker
npm run validate      # lint + dead code + testes + build
```

O CI envia cobertura ao Codecov quando o token/repositório estiver configurado.

## Observabilidade

As integrações são ativadas apenas quando suas variáveis existem:

- Sentry: `VITE_SENTRY_DSN`
- Datadog RUM: `VITE_DATADOG_APPLICATION_ID` e `VITE_DATADOG_CLIENT_TOKEN`
- New Relic Browser: `VITE_NEW_RELIC_LICENSE_KEY` e `VITE_NEW_RELIC_APPLICATION_ID`
- OpenTelemetry OTLP/HTTP: `VITE_OTEL_EXPORTER_URL`

Não habilite as quatro em produção sem definir amostragem e responsabilidade: isso pode duplicar telemetria e custo. O código está pronto para avaliação; escolha um backend principal antes do deploy.

## Motion e desempenho

Rotas e gráficos usam `React.lazy`; telas e gráficos possuem skeleton; salvamentos mostram progresso/feedback; entradas, diálogos e toasts têm animações curtas. `prefers-reduced-motion` é respeitado. A referência `github.com/kylezantos/design-principles` não estava disponível como skill no ambiente de geração, portanto os princípios foram aplicados diretamente e a validação da skill permanece como tarefa de revisão.

## Fluxo obrigatório de GitHub

Leia `AGENTS.md`. Toda tarefa nasce em Issue, usa branch própria e termina em PR mencionando `Closes #N`. `ISSUES.md` contém o backlog inicial e `.github` contém os templates e o workflow de qualidade.

Issues e PRs não foram criados remotamente porque nenhum repositório GitHub foi informado/conectado nesta execução. Depois de subir o projeto, crie as Issues de `ISSUES.md`; os PRs devem ser separados por assunto para manter deploys controláveis.
