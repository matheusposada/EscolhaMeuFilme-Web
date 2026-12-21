# Escolha Meu Filme (Web)

Contexto do projeto para o Claude Code. Leia este arquivo inteiro antes de qualquer alteração.

## Visão geral

Aplicação web que recomenda um filme aleatório da categoria (gênero) escolhida, usando a API do TMDB. O backend é **Java + Spring Boot** e expõe uma API REST; o frontend antigo é HTML/CSS/JS puro em `src/main/resources/static/`. O trabalho atual é a **reescrita do frontend** para **React + TypeScript + Tailwind CSS**, com visual novo inspirado em serviços de streaming. O backend continua em Spring Boot e só muda quando a interface precisa de um dado novo (sempre com explicação e commit separado).

- A versão antiga do frontend está preservada na tag Git `v1-vanilla`.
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
7. **Decisões de visual são do Matheus.** Quando ele estiver em dúvida, mostre protótipos (HTML estático na pasta temporária, com capturas pelo Edge headless) antes de mexer no projeto; não implemente uma direção visual sem ele escolher.

## Stack e comandos

**Backend:** Java 17 (`java.version` no `pom.xml` e imagens do `Dockerfile`; o README dizia "Java 25" até o Passo 7d), Spring Boot 4 (`spring-boot-starter-webmvc`, com `spring-boot-devtools` em desenvolvimento), Maven (wrapper `mvnw`), Gson para ler o JSON do TMDB.

**Frontend (em `frontend/`):** Vite 8, React 19, TypeScript 7 (`"strict": true` explícito nos dois `tsconfig`), oxlint, Prettier (com `prettier-plugin-tailwindcss`), Tailwind CSS v4 (plugin `@tailwindcss/vite`), `react-icons`, fontes com Fontsource.

- Sem roteador, sem biblioteca de estado, sem biblioteca de requisições, sem biblioteca de animação: é uma página única com três chamadas à API.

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

Para gerar o `.jar` completo (página + API) na máquina: `npm run build` em `frontend/` e depois `.\mvnw.cmd package` na raiz; rodar com `java -jar target\escolha-meu-filme-0.0.1-SNAPSHOT.jar` e abrir `http://localhost:8081`. O Docker faz os dois passos sozinho (`docker build -t escolha-meu-filme .`, com o Docker Desktop aberto).

Com o `spring-boot:run` rodando, o devtools reinicia a API sozinho quando as classes são recompiladas (`.\mvnw.cmd compile` ou `test` em outro terminal).

O Matheus usa **Windows** (cmd/PowerShell). Evite comandos só de Unix nas instruções (`rm`, `cp`, `&&` encadeado em alguns terminais); ofereça a versão para Windows (`Copy-Item`, `Remove-Item`, `.\mvnw.cmd`).

## Estrutura de pastas

Backend:

```
src/main/java/projeto/filme/EscolhaMeuFilme/
  EscolhaMeuFilmeApplication.java   Classe principal do Spring Boot
  FilmeController.java              Endpoints REST (/filmes/...)
  TmdbClient.java                   Chamadas ao TMDB e conversão do JSON
  Filme.java                        Modelo de um filme sorteado
  Destaque.java                     Record (titulo, posterUrl) para a parede de pôsteres
  DetalhesFilme.java                Record (duracaoMinutos, diretores, elenco, streamings, ondeAssistirUrl)
  Ator.java                         Record (nome, personagem, fotoUrl)
  Streaming.java                    Record (id, nome, logoUrl)
  ConfiguracaoWeb.java              Cache de um ano para /assets/** (arquivos com hash do Vite)
src/main/resources/
  application.properties            Porta (${PORT:8081}) e inclusão do profile "secrets"
  application-secrets.properties    API key (não versionado)
  static/                           Saída do build do React (gerada pelo npm run build, ignorada pelo Git)
```

Frontend:

```
frontend/
  src/
    components/   Componentes de interface (um por arquivo, export default)
    constants/    Constantes compartilhadas (endpoints, textos de interface, classes reutilizadas)
    hooks/        Hooks de comportamento, um por responsabilidade
    services/     Acesso à API (fetch, validação e conversão das respostas)
    types/        Tipos e interfaces dos dados (Movie, respostas da API)
    utils/        Funções puras e pequenas, sem React
    index.css     Tailwind + @theme (tokens) + @utility
    App.tsx       Composição da página
    main.tsx
  public/         Arquivos servidos na raiz (favicon.svg, apple-touch-icon.png)
```

Arquivos commitados no frontend (atualize esta lista a cada passo): `index.html`, `vite.config.ts` (proxy), `.oxlintrc.json`, `.gitignore` (cobre `node_modules` e `dist`), `src/main.tsx`, `src/index.css`, `src/App.tsx`, `src/types/` (`movie.ts`, `category.ts`, `asyncState.ts`, `highlight.ts`), `src/constants/` (`api.ts`, `messages.ts`, `rating.ts`, `styles.ts`, `genreIcons.ts`), `src/utils/` (`typeGuards.ts`, `text.ts`, `errors.ts`, `loadAsyncState.ts`, `starRating.ts`, `formatters.ts`, `categories.ts`, `getErrorMessage.ts`, `genreIcon.ts`, `random.ts`, `columns.ts`, `asyncState.ts`), `src/services/` (`responseValidators.ts`, `responseMappers.ts`, `movieApi.ts`), `src/hooks/` (`useAsyncResource.ts`, `useCategories.ts`, `useHighlights.ts`, `useMovieDraw.ts`), `src/components/` (`Logo`, `Button`, `GenreIcon`, `HomeScreen`, `CategorySentence`, `DrawPanel`, `PosterWall`, `PosterWallColumn`, `ErrorMessage`, `Tag`, `StarRating`, `MoviePoster`, e ainda `MovieCard`, removido no Passo 5f). `public/` tem `favicon.svg` e `apple-touch-icon.png` (Passo 7b) e `og-image.jpg` (Passo 7d). Na raiz, `docs/` guarda as capturas do README.

Novos nos Passos 5g e 5h: `src/hooks/` (`useIsOverflowing.ts`, `useStoredState.ts`, `useStreamingServices.ts`, `useModalDialog.ts`), `src/utils/` (`storage.ts`, `arrays.ts`, `streaming.ts`), `src/types/streaming.ts`, `src/constants/storage.ts`, `src/components/` (`ExpandableText`, `WhereToWatch`, `StreamingLogo`, `CastMemberItem`, `StreamingFilterButton`, `StreamingFilterSummary`, `StreamingDialog`, `StreamingToggle`). `src/hooks/useStreamingFilter.ts` e os componentes `StreamingFilterButton`/`StreamingFilterSummary` (no lugar de `StreamingFilter`) estão aguardando commit. O Passo 5f foi commitado (`useToggle`, `useFocusOnMount`, `useCenterSelectedItem`, `scrollBehavior`, `mediaQueries`, `MovieScreen`, `MovieBackdrop`, `MovieInfo`, `FlippingPoster`, `MovieCardFront`, `MovieCardBack`, `FlipHint`, `GenreTiles`, `GenreTile`); a lista acima ainda não inclui esses arquivos.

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
- As regras valem também para o Java quando o backend for alterado (métodos curtos, uma responsabilidade, sem código morto, constantes nomeadas).

## Convenções de nomes e idioma

- **Identificadores do frontend em inglês** (variáveis, funções, componentes, campos de tipos). **Conteúdo exibido em português** (textos, `aria-label`, `alt`).
  - Certo: `selectedCategory`, `isLoading`, `label: 'Categoria'`.
  - Errado: `categoriaSelecionada`, `carregando`.
- **O backend usa identificadores em português** (`Filme`, `titulo`, `buscarGeneros`) e o JSON da API também (`titulo`, `dataLancamento`, `nota`, `sinopse`, `posterUrl`, `backdropUrl`). Não renomeie o backend sem o Matheus pedir; código Java novo segue o português do backend. No frontend, o tipo da resposta (`MovieResponse`) espelha os campos em português, e um único conversor em `services/` o transforma no tipo usado pela interface (`Movie { title, releaseDate, rating, overview, posterUrl, backdropUrl }`). Nenhum componente lê campo em português.
- Componentes e arquivos de componente: `PascalCase`. Hooks: `useAlgo`. Utilitários: `camelCase` com verbo (`formatRating`, `capitalizeFirstLetter`). Booleanos: prefixo `is`/`has`. Handlers: `handleAlgo`; props de callback: `onAlgo`.
- Um componente por arquivo, `export default`. Tipos dos dados ficam em `types/`; o tipo de uma constante de interface fica junto da constante em `constants/`.
- Arquivos que exportam componentes **não** exportam constantes ou funções (regra `react/only-export-components` do oxlint). Constantes compartilhadas vão para `constants/`.
- **Sem emoji** no README nem em outros documentos do projeto (pedido do Matheus). No site, ícones vêm do `react-icons`, nunca de emoji.

## API consumida pelo frontend

Definida em `FilmeController.java`. O frontend chama sempre caminhos relativos (`/filmes/...`), centralizados em `constants/api.ts`.

| Método | Endpoint                           | Resposta                                                                      |
| ------ | ---------------------------------- | ----------------------------------------------------------------------------- |
| GET    | `/filmes/categorias`               | Objeto `{ "nome do gênero em minúsculas": idDoGenero }` (ordem não garantida) |
| GET    | `/filmes/streamings`               | Lista `[{ id, nome, logoUrl }]`: os 10 streamings principais no Brasil, na ordem de `STREAMINGS_PRINCIPAIS` |
| GET    | `/filmes/sortear?categoria={nome}&streamings={id,id}&excluir={id,id}` | `{ id, titulo, dataLancamento, nota, sinopse, posterUrl, backdropUrl, detalhes }`; `detalhes` = `{ duracaoMinutos, diretores[], elenco[{ nome, personagem, fotoUrl }], streamings[{ id, nome, logoUrl }], ondeAssistirUrl }` ou `null` |
| GET    | `/filmes/destaques`                | Lista `[{ titulo, posterUrl }]`: ~20 filmes em alta na semana (TMDB `trending/movie/week`), só os que têm pôster |

- `dataLancamento`, `sinopse`, `posterUrl` e `backdropUrl` podem vir `null` ou vazios.
- `detalhes` vem de uma chamada extra ao TMDB só para o filme sorteado (`/movie/{id}?append_to_response=credits,watch/providers`): 4 requisições por sorteio. Se ela falhar, o controller devolve o filme com `detalhes: null` em vez de erro. Elenco limitado a 6 (`TAMANHO_ELENCO`); streamings são só os de assinatura (`flatrate`) no Brasil (`PAIS_STREAMING`); filme sem streaming vem com lista vazia e `ondeAssistirUrl` nulo. O TMDB não traduz o personagem (vem em inglês) e lista variantes do mesmo serviço como itens separados ("Netflix" e "Netflix Standard with Ads", vários "Amazon Channel").
- `streamings` é opcional (ids separados por vírgula): o `discover` recebe `watch_region=BR`, `with_watch_monetization_types=flatrate` e `with_watch_providers` com os ids unidos por `|` ("ou"), codificado como `%7C` porque `URI.create` recusa o caractere puro. Gênero sem filmes (com ou sem filtro) responde **404** (`ResponseStatusException`); o frontend mostra "Nenhum filme desse gênero nos seus streamings".
- `excluir` é opcional: ids de filmes já sorteados (do mais antigo para o mais recente). O backend sorteia entre os que não estão na lista; se todos já saíram, sorteia entre todos menos o último da lista (o que está na tela), para nunca repetir em seguida.
- Tamanhos de imagem (constantes no `TmdbClient`): pôster do sorteio `w500`, pôster da parede `w342` (menor, porque são muitos e aparecem escurecidos), backdrop `w1280`, foto de ator `w185`, logo de streaming `w92`.
- Categoria inválida gera `RuntimeException` no backend, ou seja, HTTP 500 sem corpo útil; categoria sem filmes gera 404. O frontend mostra uma mensagem genérica; não tente ler texto de erro do corpo.
- Os nomes das categorias vêm em minúsculas e com acento/espaço ("ficção científica"); o frontend ordena e capitaliza só para exibir, e envia o valor original.

## Design

**Direção: inspirado em streaming, sem copiar nenhum.** Escolhido pelo Matheus depois de três rodadas de protótipos (o "letreiro neon" foi feito e descartado; das opções de streaming, ele escolheu o "destaque em tela cheia"). Pediu explicitamente para **não parecer Netflix**: nada de vermelho, logo em maiúsculas vermelhas ou o par de botões branco + cinza.

### Identidade

- **Paleta âmbar** (escolhida entre âmbar, coral e turquesa; vermelho, azul, roxo e verde ficaram de fora por lembrarem Netflix, Prime/Disney+, HBO e Hulu). Tokens em `@theme` no `frontend/src/index.css`, contraste medido no Passo 5d:

| Token          | Valor     | Uso e contraste                                                                  |
| -------------- | --------- | -------------------------------------------------------------------------------- |
| `accent`       | `#f5b544` | botão principal, seleção, estrelas, destaques (10,8:1 no fundo; 9,8:1 em `surface`) |
| `accent-hover` | `#f8c76c` | hover do botão principal: **clareia** (num botão claro, escurecer parece "desligar") |
| `accent-ink`   | `#1a1203` | texto e ícone sobre `accent` (10,2:1; 11,8:1 no hover)                            |
| `background`   | `#0d0b09` | fundo (preto levemente quente)                                                   |
| `surface`      | `#1b1712` | cards, ladrilhos, formulário                                                     |
| `field`        | `#120f0c` | fundo do `select`                                                                |
| `border`       | `#2e2820` | bordas decorativas (não carregam informação)                                     |
| `foreground`   | `#f3f1ee` | texto principal (17,4:1 no fundo; 15,8:1 em `surface`)                           |
| `muted`        | `#b5b0aa` | texto secundário (9,1:1 no fundo; 8,3:1 em `surface`; 8,9:1 em `field`)          |
| `disabled`     | `#3a342c` | fundo de botão indisponível (`muted` por cima: 5,7:1)                            |
| `danger`       | `#ff9b85` | texto de erro, sobre `danger/10` (8,4:1)                                         |

- **Etiqueta sobre imagem:** fundo `accent-ink/70` com texto `accent` (8,5:1 no pior caso, vidro sobre pôster branco). O fundo `accent/15` testado antes dava 3,6:1 e foi trocado.
- Estrelas e nota em `accent` sobre o vidro: 4,7:1 no pior caso.
- **Logo (`Logo`):** ícone de claquete (`FaClapperboard`) num quadrado arredondado `accent` + "escolha meu filme" em minúsculas, em `font-display` extra-negrito.
- **Fontes:** títulos em **Bricolage Grotesque** (`font-display`, `@fontsource-variable/bricolage-grotesque`, nome da família `'Bricolage Grotesque Variable'`, licença OFL; dá personalidade e afasta da cara de streaming conhecido); texto em Inter (`font-sans`, `'Inter Variable'`). A Poppins saiu.
- **Botões:** arredondados (`rounded-full`, a aplicar nos Passos 5e/5f). Principal em `accent` com texto `accent-ink`; secundário com contorno claro.
- Ícones do `react-icons` (fa6); nada de emoji.

### Primeira tela (antes do sorteio)

- À esquerda: título "Não sabe o que assistir?", subtítulo e a **frase-seletor**: "Hoje eu quero ver um filme de **[categoria ⌄]**", em que a palavra em `accent` sublinhada é o próprio seletor de categoria. Botões "Sortear filme" e **"Surpreenda-me"** (sorteia a categoria também, no navegador).
- À direita: **parede de pôsteres** (dados de `/filmes/destaques`), inclinada em 3D, com colunas que deslizam devagar em sentidos alternados; escurecida da esquerda para a direita e com brilho `accent`. Escolhida a composição **lateral** (texto à esquerda, pôsteres à direita), por legibilidade e por combinar com a tela do sorteio.
- No celular: a parede vira uma faixa de pôsteres no topo, com a frase embaixo.
- Com `prefers-reduced-motion`, a parede fica parada.

### Tela do filme sorteado (destaque em tela cheia)

- Fundo: o **backdrop** do filme (`backdropUrl`) em tela cheia, escurecido por degradês (esquerda e base) para o texto ler bem. Sem backdrop, usar o pôster desfocado.
- À esquerda: etiqueta "Sorteado em {categoria}" com o ícone do gênero, título grande (Bricolage), ano + estrelas + nota `4,3/5`, sinopse (`line-clamp`), botões "Sortear outro" (principal) e um secundário.
- À direita: o **pôster que gira** (levemente inclinado): frente com a capa, verso com elenco (6 fotos redondas, nome e personagem), direção e duração; reaproveita o giro 3D feito no protótipo neon (`useToggle`, faces com `backface-hidden`, botão transparente com rótulo `sr-only`, `motion-reduce:transition-none`).
- Embaixo: **ladrilhos de gênero** ("Que tal outro gênero?"): quadrados com ícone + nome, rolagem horizontal; o selecionado fica em `accent`. Escolhidos no lugar de pílulas (o Matheus achou pílulas batidas; a alternativa "ingressos" foi descartada).
- O mapa gênero → ícone está em `constants/genreIcons.ts` (`GENRE_ICONS: Partial<Record<string, IconType>>`, chaves iguais aos 19 nomes que a API devolve, em minúsculas e com acento) e é lido por `getGenreIcon` (`utils/genreIcon.ts`), que cai em `DEFAULT_GENRE_ICON` (`FaFilm`) para gênero novo. O `Partial` faz o TypeScript exigir esse tratamento do "não encontrado".

### Regras de design que continuam valendo

- Confira o contraste de toda cor nova numericamente (mínimo 4,5:1 em texto pequeno) e registre na tabela de tokens.
- Texto sobre imagem (backdrop, pôster) sempre com degradê ou vidro escuro por baixo; recalcule o contraste no pior caso (imagem branca).
- Estrelas: nota do TMDB (0 a 10) vira 0 a 5, arredondada para meia estrela (`utils/starRating.ts`, `STAR_ICONS` em `constants/rating.ts`); ícones `aria-hidden` e texto acessível "Nota 4,3 de 5"; número formatado com `Intl.NumberFormat('pt-BR')`.
- Anel de foco visível só no teclado (`FOCUS_RING_CLASSES`, `focus-visible`).
- `color-scheme: dark` no `:root`, para controles nativos escuros.
- Animações com `motion-reduce:animate-none`; efeitos de hover com `motion-safe:`.
- Botão de sortear com `aria-disabled` (não `disabled`) durante o carregamento, para não perder o foco.
- Imagens decorativas (parede, backdrop, pôster desfocado) com `alt=""`; o pôster principal com `alt` "Pôster do filme {título}".

## Decisões já tomadas (e por quê)

- **Frontend em `frontend/`, no mesmo repositório:** um deploy só, e a API e a página continuam na mesma origem.
- **Build do React servido pelo Spring (Passo 6):** `build.outDir` do Vite aponta para `src/main/resources/static/` (com `emptyOutDir: true`, porque a pasta fica fora de `frontend/`), que virou saída gerada e está no `.gitignore`. Os arquivos do front antigo saíram do Git (continuam na tag `v1-vanilla`).
- **Etapa Node no `Dockerfile`, não `frontend-maven-plugin` (escolha do Matheus):** `node:24-alpine` roda `npm ci` e `npm run build`; a etapa Maven copia o `static/` gerado antes do `mvn package`. O Maven continua só Java e rápido.
- **`.dockerignore`:** tira da imagem `application-secrets.properties` (antes, um `docker build` local copiava a chave para dentro da imagem), `target/`, `static/` e `node_modules/`.
- **Favicon = logo (Passo 7b):** `favicon.svg` com o quadrado `accent` (cantos na mesma proporção do `Logo`) e a claquete em `accent-ink`, legível em 16 px. O desenho da claquete é do Font Awesome Free (CC BY 4.0): o crédito fica num comentário dentro do SVG, porque o arquivo é usado fora do `react-icons`. `apple-touch-icon.png` (180×180, sem cantos transparentes, porque o iOS arredonda sozinho) foi gerado do SVG pelo Edge headless; para refazer, renderize o SVG em 180×180 sem o `rx`.
- **Metadados no `index.html`:** `description`, `theme-color` (`#0d0b09`, repetido do token `background`, porque o HTML não lê o CSS; mudou um, mude o outro) e Open Graph básico (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`). No Passo 7d entraram `og:url`, `og:image`, `twitter:card` e `canonical`, com o endereço absoluto do Render (https://escolha-meu-filme.onrender.com/), porque as redes sociais não aceitam caminho relativo na prévia; mudou o domínio, mude no `index.html`.
- **Imagem de prévia = captura da primeira tela** (1200×630, JPEG 85, 84 KB) pelo Edge headless com o `.jar`, animações pausadas. Os pôsteres da parede mudam toda semana no site, mas a imagem fica fixa; para refazer, capture de novo nesse tamanho. JPEG porque pôsteres fotográficos em PNG passam de 1 MB.
- **README para quem chega pelo GitHub:** link do site e aviso do Render dormindo no topo, capturas em `docs/`, comandos para Windows (com nota para Linux/macOS), exemplo de resposta tirado da API real (Monstros S.A.), créditos obrigatórios ao TMDB ("não é endossado nem certificado") e à JustWatch, e ao Font Awesome. No Git o arquivo se chama `Readme.md` (o Windows não diferencia maiúsculas).
- **Cache só nos arquivos com hash (Passo 7c):** o Vite muda o nome de cada arquivo de `/assets` quando o conteúdo muda, então eles podem ficar um ano no navegador (`immutable`). O `index.html` fica sem cache longo: é ele que aponta para os nomes novos depois de um deploy. Por isso uma classe (`ConfiguracaoWeb`) e não a propriedade `spring.web.resources.cache`, que valeria para tudo.
- **`preconnect` para `image.tmdb.org`:** o maior elemento da primeira tela (LCP) é um pôster da parede, que só começa a baixar depois do JS e de `/filmes/destaques`; abrir a conexão com o servidor de imagens antes economiza DNS e TLS. Sem `crossorigin`, porque `<img>` não usa CORS.
- **LCP no celular continua perto de 5 s no Lighthouse (simulado):** o pôster depende do JS e da API, em sequência. Pré-carregar não dá (o endereço só é conhecido depois da API), e a parede é decorativa. Aceito por ora; no Render, a espera do serviço "acordando" pesa muito mais.
- **Mesma origem, sem CORS:** em desenvolvimento, o `server.proxy` do Vite repassa `/filmes` para `http://localhost:8081`; em produção, o Spring serve o build do React.
- **Sem biblioteca de requisições:** são três chamadas; `fetch` em `services/` + hooks bastam. `AbortController` cancela requisições obsoletas.
- **Validação da resposta da API no frontend:** o TypeScript não verifica dados que chegam pela rede. `fetchJson` devolve `unknown`; os type guards (`isMovieResponse`, `isCategoryResponse`) confirmam o formato, e só então os conversores (`toMovie`, `toCategories`) montam os tipos da interface. Formato inesperado vira `Error`, tratado como qualquer falha de rede.
- **Type guards genéricos em `utils/`, os da API em `services/`:** `isRecord`, `isNullableString` e `isFiniteNumber` servem para qualquer dado; `isMovieResponse` conhece o contrato do backend.
- **Texto vazio vira `null` na conversão** (`toNullIfBlank`): o TMDB às vezes manda data ou sinopse como `""`; assim a interface só precisa tratar `null`.
- **`Category { value, label }`:** `value` é o nome original, enviado à API; `label` é o capitalizado, só para exibir.
- **Ordenação com `localeCompare('pt-BR')`:** o `.sort()` do front antigo compara códigos de caractere e mandava "Ação" para depois de "Aventura".
- **Query string com `URLSearchParams`:** codifica acento e espaço (o espaço vira `+`, que o Spring entende; testado com "ficção científica").
- **Estado assíncrono como união discriminada (`AsyncState<T>`):** `idle | loading | success (com data) | error`, em vez de booleanos soltos que permitiriam combinações impossíveis.
- **`loadAsyncState` em `utils/`:** o `try/catch` de "carregou, deu erro ou foi cancelado" é igual em todos os hooks; cancelamento (`AbortError`) não muda o estado.
- **`AbortController` nos hooks:** `useCategories` cancela ao desmontar (no `StrictMode` o efeito roda duas vezes). `useMovieDraw` cancela o sorteio anterior a cada clique, para uma resposta atrasada não sobrescrever a mais recente.
- **Estado inicial em vez de `setState` no efeito:** hooks de carga começam em `loading`.
- **`useAsyncResource(request)` genérico:** "carregar uma vez ao montar, com cancelamento" é igual para categorias e destaques; `useCategories` e `useHighlights` são uma linha cada, só para dar nome. O `request` precisa ser uma função de módulo (estável): uma função criada dentro do componente mudaria a cada render e o efeito rodaria sem parar.
- **Destaques com tipos próprios** (`HighlightResponse`/`Highlight` em `types/highlight.ts`, `isHighlightListResponse`, `toHighlights`, `fetchHighlights`), seguindo o mesmo caminho do filme: `unknown` → validação → conversão.
- **`useMovieDraw` devolve `MovieDrawResult { movie, category }`:** a etiqueta mostra a categoria do filme sorteado, não a selecionada agora.
- **Categoria selecionada derivada, sem efeito:** `findSelectedCategory` devolve a escolhida ou a primeira da lista.
- **Enter dentro de um `select` não envia formulário** (envio implícito só vale para campos de texto); conferido no navegador.
- **Duas telas, escolhidas pelo `App`:** sem filme sorteado, `HomeScreen`; depois do primeiro sorteio, `MovieScreen`. Não há roteador: é só um `latestResult ? ... : ...`.
- **`useMovieDraw` guarda o último filme à parte (`latestResult`) e devolve o `status` separado:** durante um novo sorteio, ou depois de um erro, a tela continua mostrando o filme anterior (testado com erro 500 simulado).
- **Foco no título ao trocar de tela** (`useFocusOnMount`): a primeira tela some junto com o botão focado; sem isso o foco cairia no `body`. Nos sorteios seguintes o foco fica no botão, e uma região `aria-live` anuncia o filme novo.
- **`key` pelo filme no bloco do destaque:** cada filme novo remonta informação e pôster; a animação de entrada repete e o pôster volta para a frente.
- **Ladrilhos sorteiam direto ao clicar** e mostram a categoria selecionada (`aria-pressed`); clicar durante um sorteio cancela o anterior. "Sortear outro" e "Surpreenda-me" são ignorados enquanto há sorteio em andamento (guarda no `App`, num lugar só).
- **`useCenterSelectedItem`:** centraliza o ladrilho selecionado com `scrollTo` no contêiner; `scrollIntoView` também rolaria a página na vertical. Rolagem suave só sem `prefers-reduced-motion` (`getScrollBehavior`).
- **Fundo do sorteio:** backdrop com `brightness-70` e degradês (`bg-backdrop-fade-side` no computador, `bg-backdrop-fade-bottom` no celular). Pior caso medido (imagem branca): o texto fica sobre pelo menos 85% de `background`, `muted` a 7,2:1; o limite seguro é 70% (5,0:1). No celular o backdrop ocupa só o topo (`45svh`) e o texto começa abaixo dele. Sem backdrop, usa o pôster desfocado (`overflow-hidden`, senão o desfoque vaza uma borda dura).
- **Verso do pôster mostra o que não está na tela** (pedido do Matheus: antes repetia título, nota e sinopse): elenco, direção (`formatNameList` com `Intl.ListFormat`, "A e B") e duração (`formatRuntime`, "2h 15min"). No celular o card passou para `w-52` para caber; o personagem só aparece a partir de `sm`.
- **"Ler mais" só quando o texto foi cortado:** `useIsOverflowing` compara `scrollHeight` com `clientHeight` num `ResizeObserver` (mede de novo ao girar a tela ou carregar a fonte). Expandido, o texto não transborda mais; por isso o botão aparece se `isExpanded || isOverflowing`. Botão com `aria-expanded`/`aria-controls`.
- **"Onde assistir" com crédito à JustWatch:** os termos do TMDB exigem citar a JustWatch onde os dados aparecem. Logos com `alt` igual ao nome do serviço; link externo com `target="_blank"`, `rel="noopener noreferrer"` e aviso "(abre em nova aba)" para leitor de tela. A API não tem link direto para cada streaming, só para a página do TMDB.
- **Filtro "Meus streamings" (ideia da esposa do Matheus):** dois gatilhos para o mesmo painel: uma linha logo abaixo dos botões de sortear, nas duas telas ("Em todos os streamings · Escolher" / "Só em Netflix e Disney Plus · Alterar"; com mais de 3, "Só em 4 streamings"), e, a partir de `sm`, o botão "Meus streamings" com contador no cabeçalho. No celular o botão do cabeçalho some: só com ícone ele era pouco intuitivo (o Matheus apontou), e não há espaço para logo com nome e botão com texto em 320 px. A linha substituiu a dica do "Surpreenda-me". Os dois abrem um `<dialog>` nativo com os 10 serviços; nenhum marcado = sem filtro. Escolhido pelo Matheus no lugar de logos sempre visíveis ou de um segundo seletor na frase. O filtro vale para "Sortear", "Surpreenda-me" e ladrilhos.
  - **Estado do filtro num hook só (`useStreamingFilter`):** lista, seleção salva, abrir e fechar o painel; o `App` renderiza um único `StreamingDialog` e passa os gatilhos às telas como `ReactNode` (`headerAction`, `streamingSummary`).
  - **`<dialog>` com `showModal()`** (`useModalDialog`): foco preso, Esc e fundo inerte sem código; o foco volta ao botão ao fechar. Clique no fundo fecha (`event.target === event.currentTarget`).
  - **Escolha lembrada no navegador** (`useStoredState` + `readStoredValue`/`writeStoredValue`, chave `STREAMINGS_STORAGE_KEY`): o valor lido é `unknown` e passa por `isFiniteNumberArray`; `localStorage` bloqueado não quebra nada, só não lembra.
  - **`keepAvailableStreamingIds`:** ids salvos que saíram da lista são ignorados, para não haver filtro invisível.
  - **Erro com tipo:** `fetchJson` lança `HttpError` (com `status`), o estado `error` de `AsyncState` guarda o erro, e `getErrorMessage` usa `isNotFoundError` para trocar a mensagem genérica pela de "nenhum filme".
  - Ids dos streamings no Java como constantes nomeadas (`NETFLIX = 8`...), não como comentários.
- **Sem repetir filme (pedido do Matheus: "O Rei Leão" saiu 3 vezes em 10):** o conjunto de animação tem 60 filmes distintos, então foi acaso; com sorteio puro, em 10 sorteios a chance de algum repetir passa de 50%. O navegador lembra os ids sorteados (`useMovieDraw`, numa `ref` porque não é desenhada; `appendRecent` move o id repetido para o fim e guarda no máximo `MAX_REMEMBERED_MOVIES` = 100) e manda em `excluir`; o backend continua sem estado. A memória dura enquanto a página estiver aberta (recarregar zera); lembrar entre visitas seria trocar a `ref` por `useStoredState`.
- **Diretores em lista:** filmes de animação costumam ter dois ("Enrolados").
- **`Filme.toString()` removido:** sobra do app de terminal, sem uso e com emoji.
- **Uma mensagem de erro por vez** (`getErrorMessage`): erro nas categorias tem prioridade.
- **Frase-seletor com `<select>` nativo estilizado** (`appearance-none`, `field-sizing-content` para a largura acompanhar o texto): mantém teclado, leitor de tela e a lista nativa do celular sem código extra. O `<label>` é o começo da frase.
- **"Surpreenda-me" sorteia a categoria no navegador** (`pickRandomItem`) e atualiza o seletor, para a pessoa ver qual saiu; o backend não muda.
- **Parede de pôsteres:** colunas com a lista duplicada e animação de `translateY(-50%)`, assim o laço recomeça sem emenda; inclinação 3D numa `@utility wall-tilt`; escurecimento em `bg-wall-fade-side` (computador) e `bg-wall-fade-bottom` (celular). Tudo `aria-hidden` e `pointer-events-none`.
- **Primeira tela sem rolagem em nenhum tamanho** (conferido de 320×568 a 1920×1080): no celular e no tablet, a parede é um item `flex-1` acima do texto e ocupa só o espaço que sobra (mínimo `min-h-32`), em vez de uma altura fixa; o logo fica `absolute` por cima dela; fontes e espaçamentos são menores abaixo de `sm`.
- **Ícone de gênero em componente (`GenreIcon`):** guardar `getGenreIcon(...)` numa variável e desenhar `<Icone />` dentro do render é apontado pelo oxlint (`react/static-components`): parece um componente criado a cada render. O `GenreIcon` usa `createElement`.
- **Textos da interface em `constants/messages.ts` (`UI_TEXT`):** componentes não têm texto solto.
- **Hooks com export nomeado**; componentes com `export default`.
- **Imports com extensão `.ts`/`.tsx`:** padrão do template; permite rodar utilitários direto no Node para testes rápidos.
- **Vite, não Create React App; oxlint, não ESLint** (é o que o template atual traz; `react/only-export-components` equivale ao `react-refresh/only-export-components`).
- **`main.tsx` valida o `#root`** com `if` e erro claro, em vez da asserção `!`.
- **Tailwind v4, configuração em CSS:** sem `tailwind.config.js`; tokens no `@theme`, efeitos em `@utility`.
- **Backend (Passo 5c):**
  - `backdropUrl` sai do mesmo `discover` que já era chamado: nenhuma chamada extra ao TMDB.
  - `/filmes/destaques` usa `trending/movie/week` (uma chamada) e devolve só título e pôster, num `record Destaque` (Java 17): a parede não precisa do resto.
  - `TmdbClient` reorganizado para cumprir as regras: `buscarFilmesDaPagina` (antes eram dois `for` aninhados com `if`), `converterFilme`, `buscarResultados`, `lerTextoOuNulo` (também corrige `release_date` nulo, que antes quebrava com `getAsString` em `JsonNull`), `montarUrlImagem` e constantes `API_BASE_URL`, `PAGINAS_POR_GENERO` e de tamanho de imagem.
- **Protótipos de visual fora do projeto:** HTML estático na pasta temporária, capturado com o Edge headless (`puppeteer-core` instalado fora do projeto), para o Matheus comparar antes de qualquer código.

## Armadilhas conhecidas

- O `TmdbClient` faz 3 requisições ao TMDB por sorteio e busca os gêneros de novo a cada chamada; no plano gratuito do Render, a primeira resposta pode levar dezenas de segundos. A interface precisa de estado de carregamento claro.
- Em desenvolvimento (com `spring-boot-devtools`), o erro 500 do Spring vem com o `trace` Java inteiro no JSON. Mais um motivo para o frontend não exibir o corpo do erro.
- O `Dockerfile` expõe 8080, mas a porta real vem de `PORT` (`server.port=${PORT:8081}`); o Render define `PORT`.
- `transition` sem sufixo anima todas as propriedades; use `transition-transform`, `transition-opacity` ou `transition-colors`.
- **No Tailwind v4, `scale-*`, `rotate-*` e `translate-*` usam as propriedades CSS `scale`, `rotate` e `translate`, não `transform`.** `motion-reduce:transform-none` não cancela um `scale-110`; use `motion-safe:` no efeito. E `transition-none` zera a propriedade animada, não a duração.
- `text-shadow` não afeta ícones SVG; para brilho em ícone, use `filter: drop-shadow`.
- Perspectiva 3D: o ponto de fuga padrão é o centro do contêiner; ajuste com `perspective-origin-*`. Linhas finas ao longe geram serrilhado (moiré); apague a parte distante com `mask-image`.
- **Arquivos restaurados pelo `git checkout` voltam em CRLF** (por causa do `core.autocrlf=true`). Substituições por script que procuram `\n` falham sem erro nesses arquivos; confira o resultado (ou use o editor).
- A Bricolage variável do Fontsource se chama `'Bricolage Grotesque Variable'`; com o nome sem "Variable", o texto cai na fonte genérica sem erro.
- **Vite em modo dev pode guardar um arquivo vazio** se ele for lido no meio de uma gravação (aconteceu ao gravar vários arquivos de uma vez pelo terminal): o navegador mostra "does not provide an export named 'default'" num arquivo que está certo. Salvar o arquivo de novo (ou `touch`) resolve.
- **Tailwind só gera classes escritas por inteiro** no código. Não monte nomes de classe por concatenação parcial.
- **Parede em laço:** a grade fica ancorada no topo (`-top-40`, `transform-origin` no topo). Centralizada, a coluna sobe metade da altura e deixa buracos no fim da volta. Para conferir, pause as animações em 0%, 50% e 100% (`document.getAnimations()` com `currentTime`) e capture.
- Em valores arbitrários com `calc()`, use `_` onde há espaço (`calc(100%_-_5vw)`).
- Tailwind v4 renomeou `bg-gradient-to-*` para `bg-linear-to-*`, e os gradientes radiais são `bg-radial-*`.
- Camadas decorativas com `position: absolute`/`fixed` precisam de `pointer-events-none` para não bloquear cliques.
- O `prettier-plugin-tailwindcss` só ordena classes escritas em `className`; strings em constantes não são ordenadas.
- O Git do Matheus usa `core.autocrlf=true` e os arquivos Java estão em CRLF no disco; o Git avisa "LF will be replaced by CRLF" ao gravar arquivos novos com LF, o que é inofensivo. O `.gitattributes` força LF em `frontend/**` (`text=auto eol=lf`), senão o checkout em CRLF faria o `format:check` falhar; o `package-lock.json` pode ficar em CRLF no disco quando o npm o regrava (o Git grava em LF e o Prettier o ignora).
- O `.gitignore` da raiz ignora `/dist/` só na raiz; quem cobre `node_modules` e `dist` do front é o `frontend/.gitignore`. Não apague esse arquivo.
- Em Markdown, "8.1." não é marcador de lista: o Prettier junta a linha ao item anterior. Use listas com `-`.
- Windows: o shell do Matheus pode não expandir `{a,b,c}` nem ter `rm`.
- **Chave errada no Docker/Render aparece como "Não foi possível carregar as categorias"**: o TMDB responde 401 e o backend devolve 500. Procure `código 401` no log (`docker logs` ou log do Render). No teste local, a chave chegou com 14 caracteres (o texto de exemplo); a do TMDB v3 tem 32.
- Porta 8081 ocupada pelo `spring-boot:run`: rode o contêiner com `-p 8090:8081`.
- Windows: com o `.jar` rodando, o `mvnw package` falha ("Unable to rename ... .jar"): pare o `java -jar` antes de empacotar.
- **Lighthouse com Edge:** o `--chrome-path` é ignorado ("No Chrome installations found"). Abra o Edge pelo `puppeteer-core` com `--remote-debugging-port` e passe a porta para a API do Lighthouse; para a tela do filme, use `startFlow` + `snapshot` depois do sorteio. Meça contra o `.jar`, nunca contra o `npm run dev`.

## Estado atual

**Concluído e commitado pelo Matheus (antes da reescrita):**

- Backend Spring Boot com `/filmes/categorias` e `/filmes/sortear`
- Interface web em HTML/CSS/JS puro
- README
- Preparação do deploy no Render (`Dockerfile`, porta via `PORT`)

**Concluído e commitado pelo Matheus (reescrita, na `feat/react-rewrite`):**

- **Passo 0:** tag `v1-vanilla` no `ad665bb` (último commit do front antigo) e branch `feat/react-rewrite`.
- **Passo 1:** base Vite + React + TypeScript em `frontend/`, `strict`, oxlint, proxy de `/filmes` para a API.
- **Passo 2:** Tailwind v4, tokens de tema, estilo base do `body` e fontes com Fontsource.
- **Passo 3:** tipos, type guards, validadores e conversores, `services/movieApi.ts` e endpoints em `constants/api.ts`.
- **Passo 4:** `AsyncState<T>`, `isAbortError`, `loadAsyncState`, hooks `useCategories` e `useMovieDraw`.
- **Passo 5a:** tokens, animações e utilitários de nota e categoria.
- **Passo 5b:** componentes da página e primeira versão do card (visual escuro com vermelho, que será substituído).

- **Passo 5c (backend):** `backdropUrl` em `Filme`, `record Destaque`, `GET /filmes/destaques` e reorganização do `TmdbClient`.

- **Passo 5d-1 (dados):** `backdropUrl` em `MovieResponse`/`Movie`, validador e conversor; tipos, validação, conversão e `fetchHighlights` dos destaques; `useAsyncResource` (com `useCategories` reescrito em cima dele) e `useHighlights`; `GENRE_ICONS` e `getGenreIcon`. `useHighlights` só passa a ser usado no Passo 5e.
- **Passo 5d-2 (visual):** paleta âmbar com contraste medido, Bricolage Grotesque no lugar da Poppins, `Logo`, `Header` com o título novo, botão de sortear com `accent-ink` e `aria-disabled` no carregamento, etiqueta com ícone do gênero, erro e estrelas nas cores novas.

- **Passo 5e-1 (base):** `Button` (variantes `primary`/`outline` em `BUTTON_VARIANT_CLASSES`, arredondado, `aria-disabled` quando ocupado), `GenreIcon`, `pickRandomItem`, `splitIntoColumns`, `getDataOrDefault`.
- **Passo 5e-2 (primeira tela):** `HomeScreen` com frase-seletor (`CategorySentence`), `DrawPanel` com "Sortear filme" e "Surpreenda-me", `PosterWall` lateral (faixa no celular) com colunas em sentidos alternados; `Header`, `DrawForm`, `DrawButton`, `CategorySelect`, `Background` e `bg-glow` removidos. O card antigo aparece abaixo da tela até o Passo 5f.

- **Passo 5f-1 (base):** `useToggle`, `useFocusOnMount`, `useCenterSelectedItem`, `getScrollBehavior` e `REDUCED_MOTION_QUERY`, `formatReleaseDate`, textos novos e `CARD_FACE_CLASSES`.
- **Passo 5f-2 (tela do sorteio):** `useMovieDraw` com `latestResult`, `fade-in` e degradês do backdrop, `MovieScreen` (backdrop, informações, pôster que gira, ladrilhos), primeira e segunda tela trocadas pelo `App`, `MovieCard` antigo e a animação `panel-in` removidos, guarda de "sorteando" movida do `DrawPanel` para o `App`.
- **Passo 5g (detalhes do filme), em dois commits:**
  - backend: `Ator`, `Streaming`, `DetalhesFilme`, `TmdbClient.buscarDetalhes`, `Filme` com `id` e `detalhes` (`comDetalhes`), controller tolerante a falha nos detalhes;
  - frontend: tipos, validadores e conversores dos detalhes (`isArrayOf`, `isString`, `isNullableFiniteNumber`), `ExpandableText` + `useIsOverflowing`, `WhereToWatch` + `StreamingLogo`, verso com `CastMemberItem`, `formatRuntime` e `formatNameList` (`formatReleaseDate` removido).
- **Passo 5h (filtro de streamings), em dois commits:**
  - backend: `Streaming` com `id`, `GET /filmes/streamings`, parâmetro `streamings` no sorteio, 404 para gênero sem filmes;
  - frontend: `types/streaming.ts`, `HttpError`/`isNotFoundError`, erro guardado no `AsyncState`, `fetchStreamingServices` e `streamings` no sorteio, `useStreamingServices`, `useStoredState` + `utils/storage.ts`, `useModalDialog`, `useStreamingFilter`, `toggleItem`, `keepAvailableStreamingIds`, `findSelectedStreamingServices`, `buildStreamingSummary`, `StreamingFilterButton`, `StreamingFilterSummary`, `StreamingDialog`, `StreamingToggle`, `headerAction` nas duas telas.

- **Passo 5h-ajuste:** linha do filtro junto dos botões (`StreamingFilterSummary`, `buildStreamingSummary`, `findSelectedStreamingServices`), botão do cabeçalho só a partir de `sm` (`StreamingFilterButton`), estado do filtro em `useStreamingFilter` e um único `StreamingDialog` no `App`; dica do "Surpreenda-me" removida.

- **Passo 6:** `build.outDir` do Vite em `static/`, `static/` no `.gitignore`, arquivos antigos removidos, `Dockerfile` com etapa Node, `.dockerignore`.

- **Passo 6b (sem repetir filme):** backend com parâmetro `excluir` (`removerJaVistos`, `removerUltimoVisto`, `Random` como campo); frontend com `id` no `Movie`, `RandomMovieQuery`, `setIdListParam`, `EXCLUDED_MOVIES_QUERY_PARAM`, `ID_LIST_SEPARATOR` (antes `STREAMINGS_QUERY_SEPARATOR`), `appendRecent` e memória no `useMovieDraw`.

- **Passo 7a (formatação):** Prettier 3 com `prettier-plugin-tailwindcss` (`.prettierrc.json`: sem ponto e vírgula, aspas simples, `printWidth` 120, `trailingComma: all`, LF, `tailwindStylesheet` apontando para `src/index.css`, exigido pelo plugin no Tailwind v4), `.prettierignore` (`dist`, `package-lock.json`), scripts `format`/`format:check`, `.editorconfig` na raiz (2 espaços e LF no frontend, 4 espaços no Java), `.gitattributes` com LF para `frontend/**`; 14 arquivos reformatados (ordem de classes, quebras de linha).

- **Passo 7b (favicon e metadados):** `public/favicon.svg`, `public/apple-touch-icon.png`, links no `index.html`, `theme-color`, Open Graph básico e `description` que menciona os streamings.

- **Passo 7c (revisão e desempenho), num commit só:** `ConfiguracaoWeb` com `Cache-Control: max-age=31536000, public, immutable` só em `/assets/**`; `<link rel="preconnect" href="https://image.tmdb.org">` no `index.html`.

- **Passo 7d (prévia e README):** `public/og-image.jpg` (1200×630), `og:url`, `og:image` (com tipo, tamanho e `alt`), `twitter:card` e `canonical` no `index.html`; README reescrito com capturas em `docs/` (`primeira-tela.jpg`, `tela-do-filme.jpg`, `celular.jpg`).

- **Passo 8 (deploy):** tag `v1-vanilla` enviada ao GitHub; `feat/react-rewrite` juntada na `main` com `--no-ff` (`b641f1e`); Render publicou a partir da `main`.

**A reescrita está concluída.** Próximos passos saem das questões em aberto, a combinar com o Matheus.

**Verificação:**

- `npm run lint` e `npm run build` passam no que está commitado; o oxlint barra `any` e `console`.
- Passo 3: validadores e conversores testados com respostas reais da API e com casos inválidos.
- Passo 4: `loadAsyncState` testado com a API real: sucesso, erro 500 e requisição cancelada.
- Passo 5c: `.\mvnw.cmd test` passa (1 teste, contexto do Spring); `/filmes/destaques` devolveu 20 itens com pôster `w342`; `/filmes/sortear` devolveu `backdropUrl` `w1280`.
- Passo 5d: lint e build passam; página conferida no Edge headless (cores, logo, etiqueta com ícone), fontes Bricolage e Inter carregadas, `/filmes/destaques` chega pelo proxy (20 itens); único erro no console era o `favicon.ico` 404 (resolvido no Passo 7b).
- Passo 5e: lint e build passam; Edge headless em 1280×800 e 390×844 sem rolagem lateral; Tab percorre seletor, "Sortear filme" e "Surpreenda-me"; Enter no "Surpreenda-me" sorteia categoria e filme e o foco fica no botão; com `prefers-reduced-motion` a parede para (`animation-name: none`); sem erros no console. Sem rolagem em 320×568, 320×640, 360×640, 390×844, 780×600, 780×1024, 1024×600, 1280×720 e 1920×1080; parede coberta em 0%, 50% e 100% da animação.
- Passo 5f: lint e build passam; Edge headless em 1280×800, 1024×768 e 390×844 sem rolagem lateral; foco vai para o título do filme após o primeiro sorteio; pôster gira (rótulo "Ver capa" no verso); ladrilho sorteia e fica `aria-pressed`; `aria-live` anuncia o filme; erro 500 simulado mostra a mensagem e mantém o filme; sem backdrop, o pôster desfocado aparece; "Faroeste" (fim da lista) fica visível na fileira sem rolar a página; com movimento reduzido o pôster entra parado; sem erros no console.
- Passo 5g: `.\mvnw.cmd test` passa; `/filmes/sortear` devolve `detalhes` (testado com drama, animação e comédia; filme sem streaming no Brasil vem com lista vazia). No navegador (1280×800 e 390×844): "Ler mais" aparece em sinopse longa e alterna `aria-expanded`; "Onde assistir" mostra logos e link; o verso cabe no card nos dois tamanhos (6 atores, direção e duração); sem erros no console.
- Passo 5h: `.\mvnw.cmd test` passa; `/filmes/streamings` devolve os 10 serviços; "terror" com Disney+ e HBO Max sorteou filme disponível neles; "faroeste" só na Crunchyroll responde 404. No navegador: painel abre pelo teclado com foco dentro, Esc e clique no fundo fecham e o foco volta ao botão; escolha sobrevive ao recarregar (`[337,1899]`); a URL do sorteio leva `streamings=337,1899`; "Limpar seleção" zera; a mensagem de "nenhum filme" aparece e o filme anterior fica; primeira tela continua sem rolagem em 320×568 e 780×600; sem erros no console. Ajuste da linha do filtro: em 320×568 a linha aparece (sem o botão do cabeçalho), abre o painel, o foco volta para ela, e a tela não rola nem com 3 nomes; em 1280 os dois gatilhos aparecem nas duas telas.
- Passo 6: `npm run build` grava em `static/` e o Git ignora; `.\mvnw.cmd package` passa e o `.jar` contém `static/index.html` e `assets/`; o `.jar` na porta 8082 serviu `/` (text/html), os assets e `/filmes/streamings`, e o teste completo do filtro passou contra ele sem erros no console. Lockfile tem os binários `linux-x64-musl` (rolldown, Tailwind, lightningcss, oxlint) para o `npm ci` no Alpine. `docker build` testado no Passo 7d: as 3 etapas passam (`npm ci` no Alpine incluído) e o contêiner serve página e API com `-e TMDB_API_KEY` e `-e PORT`.
- Passo 6b: `.\mvnw.cmd test` passa; com "documentário" no Claro video (4 filmes), os 4 primeiros sorteios saíram diferentes e, depois de esgotar, 6 sorteios seguidos sem repetir o anterior; no navegador, 12 "Sortear outro" em animação deram 12 filmes distintos, com `excluir` crescendo de 0 a 11. Nos testes automáticos, o `StreamingDialog` fica sempre na página e também tem `aria-pressed`: não use `[aria-pressed]` para saber se a tela do filme apareceu.
- Passo 7a: `npm run format:check`, `npm run lint` e `npm run build` passam; nenhum arquivo do frontend está em CRLF no índice do Git.
- Passo 8 (produção, https://escolha-meu-filme.onrender.com/): `/`, `/og-image.jpg`, `/favicon.svg`, `/apple-touch-icon.png` e os 3 endpoints de lista com 200; `/assets/*` com cache de um ano e `/` sem; `og:image` e `preconnect` no HTML servido. Teclado igual ao local (3 Tabs até "Sortear filme", foco no título, anel em tudo), sem rolagem lateral de 320 a 1920 e sem rolagem na primeira tela em 390×844. Filtro com Netflix, Disney Plus e HBO Max salvo e lembrado depois de recarregar (`[8,337,1899]`); 4 sorteios em ação com Disney Plus, todos diferentes e disponíveis nele, `excluir` crescendo. Lighthouse em produção: celular 89 de desempenho (LCP 3,7 s; o Render comprime o JS), computador 96; acessibilidade, boas práticas e SEO 100 nos dois. Sem erros no console.
- Passo 7d: `og-image.jpg` e as tags novas conferidos dentro do `.jar` (`BOOT-INF/classes/static/`); exemplo do README conferido contra `/filmes/sortear` real; format:check (também no README), lint e build passam.
- Passo 7c: Lighthouse contra o `.jar` (porta 8082, build de produção): primeira tela com acessibilidade, boas práticas e SEO 100 no celular e no computador; desempenho 82 no celular (LCP 4,9 s; antes 80 e 5,5 s) e 93 a 98 no computador; CLS abaixo de 0,04; tela do filme (snapshot depois do sorteio, 390×844 e 1280×800) com acessibilidade e boas práticas 100. `Cache-Control` conferido: `/assets/*` com um ano, `/` sem. Teclado: 3 Tabs até "Sortear filme", Enter sorteia, foco vai ao título, todos os 27 itens da tela do filme mostram o anel e ficam visíveis, ordem igual à visual. Sem rolagem lateral em 320, 768, 1024 e 1920; sem erros no console. `.\mvnw.cmd test` passa.
- Passo 7b: `/favicon.svg` e `/apple-touch-icon.png` respondem 200 no Vite (5173) e no Spring (8081); nenhuma resposta com erro nem erro no console (o 404 do `favicon.ico` sumiu); format:check, lint e build passam.
- No protótipo neon foram conferidos no navegador (Edge headless): teclado (Tab, Enter e Espaço no card), foco mantido no botão após o sorteio com `aria-disabled`, `prefers-reduced-motion` e ausência de rolagem lateral no celular. Repetir essas verificações nas telas novas.

## Git e commits

- Padrão **Conventional Commits** em português: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`.
- Exemplos: `chore: cria base do frontend com Vite e React`, `feat: adiciona card do filme recomendado`.
- Cada commit deixa o projeto em estado que compila (`npm run build` passa e o Maven compila).
- Separar infraestrutura (hooks, utilitários, serviços, componentes base) da funcionalidade que a usa, em commits distintos. Mudanças no backend em commits próprios.
- Não reescrever histórico já enviado (`push --force`) sem o Matheus pedir.

## Questões em aberto

- **Servidor dormindo no Render gratuito:** resolvido por fora do código com um monitor do UptimeRobot (HTTP a cada 5 min em `/filmes/streamings`, que também avisa por e-mail se a chave do TMDB falhar). Um aviso de "servidor acordando" no frontend **não ajuda na primeira visita**: o `index.html` vem do mesmo Spring, então o código só roda depois que o servidor acordou. Ficaram para depois: (a) aviso quando um sorteio passar de uns 4 s (aba esquecida aberta, TMDB lento); (b) página num Static Site do Render, que não dorme, repassando `/filmes/*` para a API (mesma origem, sem CORS).

- `toggleService` calcula a nova seleção a partir do valor desenhado (`setValue(valor)`, não `setValue(anterior => ...)`): dois cliques no mesmo instante (só um script consegue) fazem o segundo apagar o primeiro. Para pessoas não acontece, porque o React redesenha entre cliques; trocar por atualização funcional em `useStoredState` deixaria o código à prova disso.

- Agrupar variantes do mesmo streaming ("Netflix" e "Netflix Standard with Ads", "Amazon Channel")? O Matheus vai avaliar depois de ver.
- "Surpreenda-me" com filtro pode cair num gênero sem filmes e mostrar a mensagem de "nenhum filme"; vale tentar outro gênero automaticamente?
- Vale ajustar mais o backend (cache dos gêneros, dos destaques e da lista de streamings; 400 em vez de 500 para categoria inválida) ou fica para depois da reescrita?
