# Escolha Meu Filme (Web)

Contexto do projeto para o Claude Code. Leia este arquivo inteiro antes de qualquer alteração.

## Visão geral

Aplicação web que recomenda um filme aleatório da categoria (gênero) escolhida, usando a API do TMDB. O backend é **Java + Spring Boot** e expõe uma API REST; o frontend hoje é HTML/CSS/JS puro em `src/main/resources/static/`. O trabalho atual é a **reescrita do frontend** para **React + TypeScript + Tailwind CSS**. O backend continua em Spring Boot e só muda se a reescrita exigir (e com explicação).

- A versão antiga do frontend será preservada na tag Git `v1-vanilla`.
- A reescrita acontece na branch `feat/react-rewrite`. A `main` só recebe o resultado no final.
- O conteúdo exibido (textos do site) é em **português do Brasil**.
- O projeto já está publicado no **Render** (plano gratuito, via `Dockerfile`): a primeira visita demora porque o serviço "acorda".
- Começou como app de terminal em Java puro (repositório `EscolhaMeuFilme`); este é o "Nível 4" do roadmap do README.

## Como trabalhar neste projeto

O Matheus está construindo o projeto **passo a passo, para aprender**. Ele faz os commits e quer entender cada decisão. Por isso:

1. **Explique o porquê** de cada decisão técnica, em português, de forma curta e concreta. Não entregue só o código.
2. **Trabalhe em passos pequenos.** Um passo = um tema coerente = um ou dois commits. Não adiante passos futuros sem ele pedir.
3. **Não faça commit nem push por conta própria.** Prepare as alterações, sugira a mensagem de commit e deixe ele commitar.
4. Antes de dar um passo como pronto, rode `npm run lint` e `npm run build` (na pasta `frontend/`). Se o passo mexer no backend, rode também os testes do Maven. Se algo falhar, corrija ou avise.
5. Quando uma regra de qualidade (abaixo) entrar em conflito com uma solução rápida, siga a regra e explique.
6. Se encontrar algo nos passos anteriores que viole as regras, **aponte e proponha a correção** em vez de ignorar.

## Stack e comandos

**Backend (já existe):** Java 17 (`java.version` no `pom.xml` e imagens do `Dockerfile`; o README diz "Java 25", corrigir no passo do README), Spring Boot 4 (`spring-boot-starter-webmvc`), Maven (wrapper `mvnw`), Gson para ler o JSON do TMDB.

**Frontend (em `frontend/`):** Vite 8, React 19, TypeScript 7 (`"strict": true` explícito nos dois `tsconfig`), oxlint, Tailwind CSS v4 (plugin `@tailwindcss/vite`), `react-icons`.

- Sem roteador, sem biblioteca de estado, sem biblioteca de requisições, sem biblioteca de animação: é uma página única com duas chamadas à API.

```bash
# Backend (na raiz do projeto)
.\mvnw.cmd spring-boot:run   # sobe a API em http://localhost:8081
.\mvnw.cmd test              # testes

# Frontend (na pasta frontend/)
npm install
npm run dev           # servidor de desenvolvimento (Vite), repassa /filmes para a API
npm run lint          # oxlint
npm run build         # tsc + vite build; precisa passar antes de cada commit
npm run format        # Prettier: formata o projeto
npm run format:check  # Prettier: só confere (usar no CI)
```

Para rodar localmente, a API precisa de `src/main/resources/application-secrets.properties` com `tmdb.api.key=...` (não versionado; há um `.example`). No Render, a chave vem de variável de ambiente.

O Matheus usa **Windows** (cmd/PowerShell). Evite comandos só de Unix nas instruções (`rm`, `cp`, `&&` encadeado em alguns terminais); ofereça a versão para Windows (`Copy-Item`, `Remove-Item`, `.\mvnw.cmd`).

## Estrutura de pastas

Backend (atual):

```
src/main/java/projeto/filme/EscolhaMeuFilme/
  EscolhaMeuFilmeApplication.java   Classe principal do Spring Boot
  FilmeController.java              Endpoints REST (/filmes/...)
  TmdbClient.java                   Chamadas ao TMDB e conversão do JSON
  Filme.java                        Modelo de um filme
src/main/resources/
  application.properties            Porta (${PORT:8081}) e inclusão do profile "secrets"
  application-secrets.properties    API key (não versionado)
  static/                           Frontend antigo (index.html, style.css, script.js); vira saída do build do React
```

Frontend (planejado):

```
frontend/
  src/
    components/   Componentes de interface (um por arquivo, export default)
    constants/    Constantes compartilhadas (endpoints, textos de interface, estilos de botão)
    hooks/        Hooks de comportamento, um por responsabilidade
    services/     Acesso à API (fetch, validação e conversão das respostas)
    types/        Tipos e interfaces dos dados (Movie, respostas da API)
    utils/        Funções puras e pequenas, sem React
    index.css     Tailwind + @theme (tokens)
    App.tsx       Composição da página
    main.tsx
  public/         Arquivos servidos na raiz (favicon)
```

Arquivos existentes até agora no frontend React (atualize esta lista a cada passo): `index.html`, `vite.config.ts` (proxy), `.oxlintrc.json`, `.gitignore` (veio do template; cobre `node_modules` e `dist`), `src/main.tsx` (importa fontes e CSS), `src/index.css` (Tailwind, `@theme` e estilo base do `body`), `src/App.tsx` (provisório), `src/types/` (`movie.ts`, `category.ts`), `src/constants/api.ts`, `src/utils/` (`typeGuards.ts`, `text.ts`), `src/services/` (`responseValidators.ts`, `responseMappers.ts`, `movieApi.ts`), `src/types/asyncState.ts`, `src/utils/` (`errors.ts`, `loadAsyncState.ts`), `src/hooks/` (`useCategories.ts`, `useMovieDraw.ts`), `src/constants/` (`messages.ts`, `rating.ts`, `styles.ts`), `src/utils/` (`starRating.ts`, `formatters.ts`, `categories.ts`, `getErrorMessage.ts`), `src/components/` (`Background`, `Header`, `CategorySelect`, `DrawButton`, `DrawForm`, `ErrorMessage`, `Tag`, `StarRating`, `MoviePoster`, `MovieCard`). O `App.tsx` já monta a página real. Ainda não há `public/`.

## Regras de qualidade (definidas pelo Matheus, obrigatórias)

1. Código organizado em módulos e componentes reutilizáveis.
2. Boas práticas de clareza, legibilidade e organização.
3. Todas as variáveis, funções e componentes tipados (retorno de componente: `ReactElement`; de função: tipo explícito).
4. Interfaces e tipos personalizados para representar os dados.
5. Nomes claros, descritivos e padronizados.
6. Cada função tem uma única responsabilidade.
7. Evitar funções longas e lógica aninhada: **no máximo dois níveis de aninhamento**.
8. Módulos com responsabilidades bem definidas.
9. Reutilização por funções utilitárias, sem repetição de código.
10. Sem funções não utilizadas e sem `console.log` ou mensagens de depuração.
11. Sem comentários que não sejam essenciais. Comente apenas um **porquê** que o código não mostra.
12. Evitar `any`. Se usar `unknown`, valide ou converta explicitamente antes de usar.

Aplicação prática:

- Lógica de estado/efeito vai para `hooks/`; acesso à API vai para `services/`; cálculo puro vai para `utils/`; o componente só desenha.
- Números mágicos viram constantes nomeadas (`SCREAMING_SNAKE_CASE`).
- Props de todo componente têm `interface NomeDoComponenteProps`.
- O oxlint (`.oxlintrc.json`) barra, como `error`: `any` (`typescript/no-explicit-any`), `console` (`no-console`), exportar algo além do componente (`react/only-export-components`) e dependências erradas de hooks (`react/exhaustive-deps`). O `tsconfig` barra variável e parâmetro não usados.
- `response.json()` devolve `any`: trate o resultado como `unknown` e valide com funções de verificação de tipo (`isMovieResponse`) antes de usar (regra 12).
- As regras valem também para o Java quando o backend for alterado (métodos curtos, uma responsabilidade, sem código morto).

## Convenções de nomes e idioma

- **Identificadores do frontend em inglês** (variáveis, funções, componentes, campos de tipos). **Conteúdo exibido em português** (textos, `aria-label`, `alt`).
  - Certo: `selectedCategory`, `isLoading`, `label: 'Categoria'`.
  - Errado: `categoriaSelecionada`, `carregando`.
- **O backend usa identificadores em português** (`Filme`, `titulo`, `buscarGeneros`) e o JSON da API também (`titulo`, `dataLancamento`, `nota`, `sinopse`, `posterUrl`). Não renomeie o backend sem o Matheus pedir. No frontend, o tipo da resposta (`MovieResponse`) espelha os campos em português, e um único conversor em `services/` o transforma no tipo usado pela interface (`Movie { title, releaseDate, rating, overview, posterUrl }`). Nenhum componente lê campo em português.
- Componentes e arquivos de componente: `PascalCase`. Hooks: `useAlgo`. Utilitários: `camelCase` com verbo (`formatRating`, `capitalizeFirstLetter`). Booleanos: prefixo `is`/`has`. Handlers: `handleAlgo`; props de callback: `onAlgo`.
- Um componente por arquivo, `export default`. Tipos dos dados ficam em `types/`; o tipo de uma constante de interface fica junto da constante em `constants/`.
- Arquivos que exportam componentes **não** exportam constantes ou funções (regra `react/only-export-components` do oxlint). Constantes compartilhadas vão para `constants/`.
- **Sem emoji** no README nem em outros documentos do projeto (pedido do Matheus). No site, ícones vêm do `react-icons`, nunca de emoji (o frontend atual usa emoji no título e na nota; a reescrita troca por ícones).

## API consumida pelo frontend

Definida em `FilmeController.java`. O frontend chama sempre caminhos relativos (`/filmes/...`), centralizados em `constants/`.

| Método | Endpoint                           | Resposta                                                                    |
| ------ | ---------------------------------- | --------------------------------------------------------------------------- |
| GET    | `/filmes/categorias`               | Objeto `{ "nome do gênero em minúsculas": idDoGenero }` (ordem não garantida) |
| GET    | `/filmes/sortear?categoria={nome}` | `{ titulo, dataLancamento, nota, sinopse, posterUrl }`                       |

- `dataLancamento`, `sinopse` e `posterUrl` podem vir `null` ou vazios: a interface mostra "Ano desconhecido", "Sinopse não disponível." e, sem pôster, o fundo com ícone descrito em "Card do filme".
- Categoria inválida ou sem filmes gera `RuntimeException` no backend, ou seja, HTTP 500 sem corpo útil. O frontend mostra uma mensagem genérica; não tente ler texto de erro do corpo.
- Os nomes das categorias vêm em minúsculas e com acento/espaço ("ficção científica"); o frontend ordena e capitaliza só para exibir, e envia o valor original.

## Design

O visual atual é escuro, com vermelho de destaque, cards arredondados e brilhos radiais no fundo. A reescrita mantém essa identidade (pode refinar, mas mudanças grandes de visual são decisão do Matheus).

**Tokens** (em `@theme` no `frontend/src/index.css`, a partir das variáveis do `style.css` antigo; cada um vira classes do Tailwind, ex.: `bg-surface`, `text-muted`, `border-border`):

| Token          | Valor     | Uso                                                                       |
| -------------- | --------- | ------------------------------------------------------------------------- |
| `accent`       | `#e50914` | botão principal, foco, destaques (texto branco: 4,8:1)                    |
| `accent-hover` | `#c8070f` | hover do botão (texto branco: 6,0:1; o antigo `#f6121d` dava 4,2:1)       |
| `background`   | `#0a0a0c` | fundo da página                                                           |
| `surface`      | `#1a1a1e` | cards                                                                     |
| `field`        | `#0f0f11` | fundo do select                                                           |
| `border`       | `#2a2a2e` | bordas de cards e campos                                                  |
| `foreground`   | `#f5f5f5` | texto principal (18,1:1 no fundo)                                         |
| `muted`        | `#a3a3a8` | rótulos, ano, subtítulo (7,9:1 no fundo; 6,9:1 em `surface`; 7,6:1 em `field`) |
| `disabled`     | `#3a3a3e` | fundo do botão desabilitado (`muted` por cima: 4,5:1)                     |
| `danger`       | `#ff8a8a` | texto da mensagem de erro (8,3:1 sobre `accent/10`)                       |
| `star`         | `#f5c542` | estrelas da nota (decorativas, `aria-hidden`)                             |

- Texto sobre `accent` é **branco puro** (`text-white`): o `foreground` sobre o vermelho dá 4,4:1, abaixo do mínimo.
- Confira o contraste de toda cor nova numericamente (mínimo 4,5:1 em texto pequeno) e registre aqui.
- Painel de vidro do card (`bg-black/70` sobre o pôster): no pior caso (pôster branco) o fundo fica `#4d4d4d`; branco dá 8,5:1 e `text-white/80` dá 6,1:1. Não use menos que `/70` no texto nem menos opacidade no vidro sem recalcular.
- Animações e efeitos no `@theme`/`@utility` do `index.css`: `animate-card-in` (card: fade e sobe), `animate-panel-in` (painel sobe, com atraso), `bg-glow` (brilhos radiais do fundo). `color-scheme: dark` no `:root` faz controles nativos (lista do `select`, barra de rolagem) ficarem escuros.
- Anel de foco: `FOCUS_RING_CLASSES` em `constants/styles.ts` (contorno `accent` só no foco por teclado, `focus-visible`), usado no `select` e no botão.
- O `body` recebe fundo, fonte e cor de texto em `@layer base` no `index.css`; os componentes não repetem isso.
- Fontes **hospedadas no próprio site com Fontsource**, importadas no `main.tsx`: `font-sans` = `'Inter Variable'` (`@fontsource-variable/inter`, um arquivo cobre todos os pesos); `font-display` = Poppins só no peso 700 (`@fontsource/poppins/700.css`), usado nos títulos. Para outro peso da Poppins, importe o CSS correspondente. O build lista vários arquivos de fonte (um por alfabeto), mas o navegador baixa só os do alfabeto usado na página, graças ao `unicode-range`.
- Layout: coluna central de até 900px; card de controles (select + botão) e, abaixo, o card do filme centralizado. Abaixo de 640px (`sm`) o card de controles empilha select e botão.
- Movimento: as animações de entrada do card do filme usam `motion-reduce:animate-none`; o zoom do pôster só existe com `motion-safe:group-hover:scale-110`.

### Card do filme (`MovieCard`, Passo 5)

Inspirado, sem cópia, num card de referência de filmes (pôster em tela cheia com painel de vidro por cima). Decidido pelo Matheus: feito só na reescrita em React (o front antigo não muda), só com os dados que a API já devolve e com os detalhes subindo sozinhos.

- **Formato:** o pôster ocupa o card inteiro, proporção 2:3 (`aspect-2/3`, a mesma dos pôsteres do TMDB), largura máxima de 324px (`max-w-81`) e `w-full` no celular. Cantos bem arredondados (`rounded-2xl`), `overflow-hidden` e sombra.
- **Painel de detalhes:** fica na parte de baixo, sobre o pôster, com fundo escuro translúcido e desfoque (`bg-black/70 backdrop-blur-lg`), texto branco.
- **Conteúdo do painel, em ordem:**
  - título (`h2`, negrito);
  - ano, mais apagado ("Ano desconhecido" sem data);
  - nota em 5 estrelas e o número ao lado no formato `3,9/5`;
  - a categoria escolhida como etiqueta em pílula (contorno `accent`);
  - sinopse com `line-clamp` para não passar do card ("Sinopse não disponível." quando vazia).
  - Sem duração, classificação indicativa, vários gêneros nem elenco: a API não devolve esses dados, e buscá-los exigiria mais chamadas ao TMDB (sorteio mais lento no Render gratuito).
- **Entrada:** o card aparece (fade + sobe um pouco) com o pôster, e logo depois o painel desliza de baixo para cima (animação com atraso). Não depende de hover, então funciona no celular e no teclado. Ao sortear outro filme, as animações rodam de novo sem precisar de `key`: durante o carregamento o card sai da tela (estado `loading`) e volta montado do zero.
- **Hover:** só um detalhe extra: o pôster dá um leve zoom (`motion-safe:group-hover:scale-110` com `transition-transform`).
- **Estrelas:** a nota do TMDB vai de 0 a 10 e vira 0 a 5, arredondada para meia estrela. O cálculo fica em `utils/starRating.ts` (`toStarRating`, `getStarKinds`), com constantes nomeadas (`MAX_TMDB_RATING = 10`; `STAR_COUNT = 5` e `STAR_ICONS: Record<StarKind, IconType>` em `constants/rating.ts`, sem cadeia de `if` para escolher o ícone). Os ícones vêm do `react-icons` (estrela cheia, meia e vazia), em dourado; as estrelas são `aria-hidden` e o texto acessível diz "Nota 3,9 de 5". O número é formatado com `Intl.NumberFormat('pt-BR')`, não com `toFixed`, para usar vírgula.
- **Sem pôster:** como o card é o pôster, em vez de escondê-lo mostrar um fundo `surface` com um ícone de filme centralizado (`aria-hidden`).
- **Imagem:** `alt` com o título do filme, `object-cover`, `loading` padrão (é o conteúdo principal, não deve ser adiado).
- Acessibilidade: `label` ligado ao `select`; botão desabilitado durante o carregamento com texto "Recomendando..."; mensagem de erro em região `role="alert"`; `alt` do pôster com o título do filme; decoração com `aria-hidden`.

## Decisões propostas (confirmar com o Matheus no passo correspondente)

- **Frontend em `frontend/`, no mesmo repositório:** um deploy só, e a API e a página continuam na mesma origem.
- **Mesma origem, sem CORS:** em desenvolvimento, o `server.proxy` do Vite repassa `/filmes` para `http://localhost:8081`; em produção, o Spring serve o build do React. Assim o backend não precisa de configuração de CORS.
- **Build do React servido pelo Spring:** o `vite build` gera os arquivos em `src/main/resources/static/` (que passa a ser saída gerada e entra no `.gitignore`), e o `Dockerfile` ganha uma etapa Node que roda `npm ci` e `npm run build` antes do Maven. Alternativa a avaliar: `frontend-maven-plugin`.
- **Sem biblioteca de requisições:** são duas chamadas; `fetch` em `services/` + hooks (`useCategories`, `useMovieDraw`) bastam. Usar `AbortController` para não atualizar estado de componente desmontado.
- **Validação da resposta da API no frontend:** o TypeScript não verifica dados que chegam pela rede. `fetchJson` devolve `unknown`; os type guards (`isMovieResponse`, `isCategoryResponse`) confirmam o formato, e só então os conversores (`toMovie`, `toCategories`) montam os tipos da interface. Formato inesperado vira `Error`, tratado como qualquer falha de rede.
- **Type guards genéricos em `utils/`, os da API em `services/`:** `isRecord`, `isNullableString` e `isFiniteNumber` servem para qualquer dado; `isMovieResponse` conhece o contrato do backend.
- **Texto vazio vira `null` na conversão** (`toNullIfBlank`): o TMDB às vezes manda data ou sinopse como `""`; assim a interface só precisa tratar `null`.
- **`Category { value, label }`:** `value` é o nome original, enviado à API; `label` é o capitalizado, só para exibir.
- **Ordenação com `localeCompare('pt-BR')`:** o `.sort()` do front antigo compara códigos de caractere e mandava "Ação" para depois de "Aventura".
- **Query string com `URLSearchParams`:** codifica acento e espaço (o espaço vira `+`, que o Spring entende; testado com "ficção científica").
- **Estado assíncrono como união discriminada (`AsyncState<T>`):** `idle | loading | success (com data) | error`. Um estado só, em vez de `isLoading` + `hasError` + `data` soltos, que permitiriam combinações impossíveis (carregando e com erro ao mesmo tempo). O TypeScript só deixa ler `data` depois de checar `status === 'success'`.
- **`loadAsyncState` em `utils/`:** o `try/catch` de "carregou, deu erro ou foi cancelado" é igual nos dois hooks; fica num utilitário sem React. Cancelamento (`AbortError`) não muda o estado.
- **`AbortController` nos hooks:** `useCategories` cancela ao desmontar (no `StrictMode` de desenvolvimento o efeito roda duas vezes, e a primeira requisição é cancelada). `useMovieDraw` cancela o sorteio anterior a cada clique, para uma resposta atrasada não sobrescrever a mais recente, e o pendente ao desmontar.
- **Estado inicial em vez de `setState` no efeito:** `useCategories` já começa em `loading`, então o efeito só chama `setState` quando a resposta chega.
- **`useMovieDraw` devolve `MovieDrawResult { movie, category }`:** a etiqueta do card mostra a categoria do filme sorteado, não a que está selecionada agora (o visitante pode trocar o select depois do sorteio).
- **Categoria selecionada derivada, sem efeito:** o `App` guarda só o valor escolhido; `findSelectedCategory` devolve a categoria correspondente ou a primeira da lista. Assim, quando as categorias chegam, a primeira já vale como selecionada, sem `useEffect` para "inicializar" o estado.
- **`DrawForm` é um `<form>` com botão `type="submit"`:** Enter no select também sorteia, e o navegador cuida do teclado.
- **Uma mensagem de erro por vez** (`getErrorMessage`): erro nas categorias tem prioridade, porque sem elas não há sorteio.
- **Textos da interface em `constants/messages.ts` (`UI_TEXT`):** componentes não têm texto solto.
- **Hooks com export nomeado** (`export function useCategories`); componentes com `export default`.
- **Imports com extensão `.ts`/`.tsx`:** segue o padrão do template (`allowImportingTsExtensions`) e permite rodar utilitários direto no Node para testes rápidos.
- **Vite, não Create React App:** CRA foi descontinuado; Vite é o padrão atual.
- **oxlint, não ESLint:** é o linter que o template atual do Vite traz (o portfólio usou ESLint porque o template da época era outro). Tem as regras de que o projeto precisa, é bem mais rápido e usa um único arquivo de configuração. `react/only-export-components` equivale ao `react-refresh/only-export-components` do ESLint.
- **`main.tsx` valida o `#root`** com `if` e erro claro, em vez da asserção `!`, que esconderia o problema.
- **Tailwind v4, configuração em CSS:** sem `tailwind.config.js`; tokens no `@theme`.

## Armadilhas conhecidas

- **O `script.js` atual não codifica a categoria na URL** (`?categoria=${categoria}`). Na reescrita, use `encodeURIComponent` (ou `URLSearchParams`): "ficção científica" tem espaço e acento.
- O `TmdbClient` faz 3 requisições ao TMDB por sorteio e busca os gêneros de novo a cada chamada; no plano gratuito do Render, a primeira resposta pode levar dezenas de segundos. A interface precisa de estado de carregamento claro.
- Em desenvolvimento (com `spring-boot-devtools`), o erro 500 do Spring vem com o `trace` Java inteiro no JSON. Mais um motivo para o frontend não exibir o corpo do erro.
- O `Dockerfile` expõe 8080, mas a porta real vem de `PORT` (`server.port=${PORT:8081}`); o Render define `PORT`.
- No `MovieCard`, `transition` sem sufixo anima todas as propriedades; use `transition-transform` no zoom do pôster. A sinopse precisa de `line-clamp`, senão sinopses longas empurram o painel para fora do card (que tem `overflow-hidden`).
- **Tailwind só gera classes escritas por inteiro** no código. Não monte nomes de classe por concatenação parcial.
- Em valores arbitrários com `calc()`, use `_` onde há espaço (`calc(100%_-_5vw)`).
- Tailwind v4 renomeou `bg-gradient-to-*` para `bg-linear-to-*`, e os gradientes radiais são `bg-radial-*`.
- Camadas decorativas com `position: absolute`/`fixed` precisam de `pointer-events-none` para não bloquear cliques.
- O `prettier-plugin-tailwindcss` só ordena classes escritas em `className`; strings em constantes não são ordenadas.
- O Git do Matheus usa `core.autocrlf=true`. O `.gitattributes` atual só cobre `mvnw` e `*.cmd`; ao configurar o Prettier, acrescentar `eol=lf` para os arquivos do frontend, senão o `format:check` falha.
- O `.gitignore` da raiz ignora `/dist/` só na raiz; quem cobre `node_modules` e `dist` do front é o `frontend/.gitignore`. Não apague esse arquivo.
- Em Markdown, "8.1." não é marcador de lista: o Prettier junta a linha ao item anterior. Use listas com `-`.
- Windows: o shell do Matheus pode não expandir `{a,b,c}` nem ter `rm`.

## Estado atual

**Concluído e commitado pelo Matheus (antes da reescrita):**

- Backend Spring Boot com `/filmes/categorias` e `/filmes/sortear`
- Interface web em HTML/CSS/JS puro
- README
- Preparação do deploy no Render (`Dockerfile`, porta via `PORT`)

**Concluído e commitado pelo Matheus (reescrita, na `feat/react-rewrite`):**

- **Passo 0:** tag `v1-vanilla` no `ad665bb` (último commit do front antigo) e branch `feat/react-rewrite`.
- **Passo 1:** base Vite + React + TypeScript em `frontend/`, `strict`, oxlint (`no-explicit-any`, `no-console`), proxy de `/filmes` para a API, `.gitignore`.
- **Passo 2:** Tailwind v4 (`@tailwindcss/vite`, em `devDependencies`), tokens de tema (com `accent-hover` escurecido por contraste), estilo base do `body` e fontes com Fontsource.
- **Passo 3:** tipos (`MovieResponse`, `Movie`, `CategoryResponse`, `Category`), type guards em `utils/typeGuards.ts`, utilitários de texto, validadores e conversores em `services/`, `services/movieApi.ts` (`fetchCategories`, `fetchRandomMovie`) e endpoints em `constants/api.ts`.
- **Passo 4:** tipo `AsyncState<T>`, utilitários `isAbortError` e `loadAsyncState`, hooks `useCategories` e `useMovieDraw` (carregamento, erro, cancelamento).

**Pronto, aguardando commit (sugestão: dois commits):**

- **Passo 5a (infraestrutura):** tokens `disabled`, `danger`, `star`, animações, `bg-glow` e `color-scheme`; `constants/` (`messages.ts`, `rating.ts`, `styles.ts`); `utils/` (`starRating.ts`, `formatters.ts`, `categories.ts`, `getErrorMessage.ts`); `AsyncStatus` e `MovieDrawResult`; `useMovieDraw` passa a receber `Category` e devolver `MovieDrawResult`.
- **Passo 5b (interface):** componentes `Background`, `Header`, `CategorySelect`, `DrawButton`, `DrawForm`, `ErrorMessage`, `Tag`, `StarRating`, `MoviePoster`, `MovieCard` e o `App` montando a página.

**Pendente (plano da reescrita):**

- **Passo 6:** integração com o Spring: saída do build em `static/`, remoção dos arquivos antigos, `Dockerfile` com etapa Node, teste do `.jar` localmente.
- **Passo 7:** acabamento: Prettier, `.editorconfig`, `.gitattributes`, revisão no navegador (responsivo, teclado, Lighthouse), favicon, README atualizado (sem emoji, stack nova, como rodar os dois lados).
- **Passo 8:** deploy no Render a partir da `main` e conferência em produção.

**Verificação:** `npm run lint` e `npm run build` passam até o Passo 5; no Passo 5 conferido que as classes novas aparecem no CSS gerado, que `getStarKinds` arredonda certo (ex.: 7,357 vira 3 cheias e meia) e que o proxy do Vite (servidor do Matheus na 5173) entrega `/filmes/categorias` e `/filmes/sortear`. O visual do Passo 5 depende da revisão do Matheus no navegador. conferido que o oxlint barra `any` e `console` e que o CSS gerado usa os tokens. Validadores e conversores do Passo 3 testados com respostas reais da API (rodando os `.ts` direto no Node) e com casos inválidos. `loadAsyncState` testado com a API real: sucesso, erro 500 e requisição cancelada (não altera o estado). Os hooks em si ainda não rodaram num componente. Ainda não revisado no navegador por Claude.

## Git e commits

- Padrão **Conventional Commits** em português: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`.
- Exemplos: `chore: cria base do frontend com Vite e React`, `feat: adiciona card do filme recomendado`.
- Cada commit deixa o projeto em estado que compila (`npm run build` passa e o Maven compila).
- Separar infraestrutura (hooks, utilitários, serviços, componentes base) da funcionalidade que a usa, em commits distintos.
- Não reescrever histórico já enviado (`push --force`) sem o Matheus pedir.

## Questões em aberto

- Mantém o visual atual (escuro com vermelho) ou aproveita a reescrita para um visual novo?
- Build do React: etapa Node no `Dockerfile` ou `frontend-maven-plugin`?
- Vale ajustar o backend junto (cache dos gêneros, resposta 404 em vez de 500 para categoria inválida) ou fica para depois da reescrita?
