# Escolha Meu Filme

Não sabe o que assistir? Escolha um gênero (e, se quiser, os streamings que você assina) e receba um filme bem avaliado, sorteado com dados do [TMDB](https://www.themoviedb.org/).

**Acesse:** https://escolha-meu-filme.onrender.com/

> O site está no plano gratuito do Render: depois de um tempo sem visitas o servidor dorme, e a primeira abertura pode levar perto de um minuto.

![Primeira tela: a pergunta "Não sabe o que assistir?", o seletor de gênero e uma parede de pôsteres](docs/primeira-tela.jpg)

![Tela do filme sorteado: título, nota, onde assistir, sinopse e o pôster ao lado, sobre a imagem de fundo do filme](docs/tela-do-filme.jpg)

<img src="docs/celular.jpg" alt="Tela do filme sorteado no celular" width="260">

## Funcionalidades

- **Sorteio por gênero:** a frase "Hoje eu quero ver um filme de [gênero]" é o próprio seletor. "Surpreenda-me" sorteia o gênero também.
- **Filtro "Meus streamings":** marque os serviços que você assina (Netflix, Prime Video, Disney+, HBO Max, Globoplay e outros) e só aparecem filmes disponíveis neles. A escolha fica salva no navegador.
- **Sem repetir:** os filmes já sorteados na visita ficam de fora dos próximos sorteios.
- **Detalhes do filme:** ano, nota em estrelas, sinopse, onde assistir no Brasil e, no verso do pôster (que gira), elenco, direção e duração.
- **Troca rápida de gênero:** ladrilhos com ícone de cada gênero sorteiam direto ao clicar.
- **Acessível:** funciona só com teclado, tem anúncios para leitor de tela e respeita a preferência por menos movimento. Nota 100 de acessibilidade no Lighthouse.
- **Filmes conhecidos:** o sorteio usa os filmes mais populares do gênero, com pelo menos 100 votos, e deixa de fora títulos não traduzidos (em alfabetos não latinos).

## Tecnologias

**Frontend** (pasta `frontend/`)

- React 19 + TypeScript (modo `strict`)
- Vite
- Tailwind CSS v4
- oxlint e Prettier
- react-icons e Fontsource (fontes Bricolage Grotesque e Inter)

**Backend**

- Java 17 + Spring Boot 4 (API REST)
- Maven
- Gson para ler as respostas do TMDB

**Dados:** API do [TMDB](https://developer.themoviedb.org/docs); as informações de onde assistir são da [JustWatch](https://www.justwatch.com/), via TMDB.

**Deploy:** Docker no [Render](https://render.com/).

## Como funciona

A página e a API são publicadas juntas, num único `.jar`. O build do React vai para `src/main/resources/static/`, e o Spring Boot serve a página e os endpoints `/filmes/...` no mesmo endereço, sem precisar de CORS.

Em desenvolvimento, os dois lados rodam separados: o Vite serve a página com recarga instantânea e repassa as chamadas `/filmes` para a API.

O frontend não confia no formato do que chega pela rede: cada resposta da API é validada antes de ser usada e convertida para os tipos da interface.

## Como rodar localmente

### Pré-requisitos

- JDK 17 ou superior
- Node.js 24
- Uma API key gratuita do TMDB ([como obter](https://www.themoviedb.org/settings/api))

### 1. Clone e configure a chave

```powershell
git clone https://github.com/matheusposada/EscolhaMeuFilme-Web.git
cd EscolhaMeuFilme-Web
Copy-Item src\main\resources\application-secrets.properties.example src\main\resources\application-secrets.properties
```

Abra `src/main/resources/application-secrets.properties` e preencha:

```properties
tmdb.api.key=sua_chave_aqui
```

Esse arquivo não é versionado. Fora dele, a chave também pode vir da variável de ambiente `TMDB_API_KEY` (é assim no Render).

### 2. Modo de desenvolvimento

Em um terminal, suba a API (porta 8081):

```powershell
.\mvnw.cmd spring-boot:run
```

Em outro, suba a página (porta 5173):

```powershell
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173.

> No Linux ou macOS, use `./mvnw` no lugar de `.\mvnw.cmd` e `cp` no lugar de `Copy-Item`.

### 3. Versão de produção na sua máquina

```powershell
cd frontend
npm run build
cd ..
.\mvnw.cmd package
java -jar target\escolha-meu-filme-0.0.1-SNAPSHOT.jar
```

Abra http://localhost:8081.

Com Docker (o mesmo que o Render usa), os dois builds acontecem dentro da imagem:

```powershell
docker build -t escolha-meu-filme .
docker run -p 8081:8081 -e PORT=8081 -e TMDB_API_KEY=sua_chave_aqui escolha-meu-filme
```

### Comandos do frontend

| Comando                | O que faz                                   |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                 |
| `npm run build`        | Confere os tipos e gera o build de produção |
| `npm run lint`         | Análise estática (oxlint)                   |
| `npm run format`       | Formata o código (Prettier)                 |
| `npm run format:check` | Só confere a formatação                     |

## Endpoints da API

| Método | Endpoint                                                          | Descrição                                                          |
| ------ | ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| GET    | `/filmes/categorias`                                              | Gêneros disponíveis (`{ "nome": id }`)                             |
| GET    | `/filmes/streamings`                                              | Os 10 streamings principais no Brasil                              |
| GET    | `/filmes/destaques`                                               | Filmes em alta na semana, para a parede de pôsteres                |
| GET    | `/filmes/sortear?categoria={nome}&streamings={ids}&excluir={ids}` | Sorteia um filme do gênero; `streamings` e `excluir` são opcionais |

Um gênero sem filmes nos streamings escolhidos responde `404`.

**Exemplo de resposta de `/filmes/sortear?categoria=animação`** (resumido):

```json
{
  "id": 585,
  "titulo": "Monstros S.A.",
  "dataLancamento": "2001-11-01",
  "nota": 7.861,
  "sinopse": "O astro do susto, Sulley, e seu falante assistente, Mike...",
  "posterUrl": "https://image.tmdb.org/t/p/w500/...",
  "backdropUrl": "https://image.tmdb.org/t/p/w1280/...",
  "detalhes": {
    "duracaoMinutos": 92,
    "diretores": ["Pete Docter"],
    "elenco": [
      {
        "nome": "John Goodman",
        "personagem": "Sullivan (voice)",
        "fotoUrl": "..."
      }
    ],
    "streamings": [{ "id": 337, "nome": "Disney Plus", "logoUrl": "..." }],
    "ondeAssistirUrl": "https://www.themoviedb.org/movie/585-monsters-inc/watch?locale=BR"
  }
}
```

## Estrutura do projeto

```
frontend/                  Página em React + TypeScript
  src/
    components/            Componentes de interface
    hooks/                 Estado e efeitos (sorteio, filtro, carregamentos)
    services/              Chamadas à API, validação e conversão das respostas
    types/                 Tipos dos dados
    utils/                 Funções puras
    constants/             Textos, endpoints e classes reutilizadas
  public/                  Favicon e imagem de compartilhamento
src/main/java/.../
  FilmeController.java     Endpoints REST
  TmdbClient.java          Chamadas ao TMDB e conversão do JSON
  Filme.java e records     Modelos (DetalhesFilme, Ator, Streaming, Destaque)
  ConfiguracaoWeb.java     Cache dos arquivos do build
src/main/resources/
  application.properties   Porta e profile de segredos
Dockerfile                 Build do frontend (Node), do backend (Maven) e imagem final (JRE)
```

## Roadmap

- [x] Nível 1: lista de filmes fixa no código (versão terminal)
- [x] Nível 2: leitura de filmes de um arquivo CSV (versão terminal)
- [x] Nível 3: integração com a API do TMDB (versão terminal)
- [x] Nível 4: interface web com Spring Boot, depois reescrita em React + TypeScript (a versão em HTML/CSS/JS puro está na tag `v1-vanilla`)
- [x] Deploy no Render

## Projeto relacionado

Este projeto começou como um app de terminal em Java puro: [EscolhaMeuFilme](https://github.com/matheusposada/EscolhaMeuFilme).

## Créditos

Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB. Dados de onde assistir fornecidos pela JustWatch. Ícone da claquete do [Font Awesome Free](https://fontawesome.com/) (CC BY 4.0).
