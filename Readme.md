# EscolhaMeuFilme Web

Aplicativo web que recomenda filmes com base na categoria escolhida pelo usuário, usando a API do [TMDB](https://www.themoviedb.org/). Versão web (Spring Boot + HTML/CSS/JS) do projeto [EscolhaMeuFilme](https://github.com/matheusposada/EscolhaMeuFilme), que começou como um app de terminal em Java puro.

## Funcionalidades

- Lista as categorias (gêneros) disponíveis, buscadas em tempo real na API
- Sorteia um filme aleatório da categoria escolhida
- Mostra título, ano, nota e sinopse do filme
- Filtra automaticamente filmes com título não traduzido (ex: em japonês, chinês) e prioriza filmes mais populares/conhecidos
- Interface web simples, sem recarregar a página

## Tecnologias

**Backend**
- Java 25
- Spring Boot 4
- Maven
- Gson — parsing de JSON da API do TMDB
- API do [TMDB](https://developer.themoviedb.org/docs) — dados dos filmes

**Frontend**
- HTML, CSS e JavaScript puro (sem frameworks), consumindo a API via `fetch`

## Como rodar localmente

### Pré-requisitos
- JDK 17 ou superior
- Uma API key gratuita da TMDB ([como obter](https://www.themoviedb.org/settings/api))

### Passos

1. Clone o repositório
```bash
   git clone https://github.com/matheusposada/EscolhaMeuFilme-Web.git
```

2. Copie o arquivo de segredos de exemplo:
```bash
   cp src/main/resources/application-secrets.properties.example src/main/resources/application-secrets.properties
```

3. Abra `application-secrets.properties` e preencha sua API key:
```properties
   tmdb.api.key=sua_chave_aqui
```

4. Rode a classe `EscolhaMeuFilmeApplication`

5. Acesse no navegador:
http://localhost:8080

## Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/filmes/categorias` | Lista todas as categorias disponíveis |
| GET | `/filmes/sortear?categoria={nome}` | Sorteia um filme da categoria informada |

**Exemplo de resposta — `/filmes/sortear?categoria=terror`:**
```json
{
  "titulo": "Hereditário",
  "dataLancamento": "2018-06-07",
  "nota": 7.3,
  "sinopse": "Depois da morte da matriarca..."
}
```

## Estrutura do projeto

src/main/java/.../
├── EscolhaMeuFilmeApplication.java   → classe principal do Spring Boot
├── FilmeController.java              → endpoints da API REST
├── TmdbClient.java                   → comunicação com a API do TMDB
└── Filme.java                        → modelo de dados de um filme
src/main/resources/
├── application.properties            → configurações gerais
├── application-secrets.properties    → API key (não versionado)
└── static/
├── index.html
├── style.css
└── script.js


## Configuração de segredos

A API key do TMDB fica em `application-secrets.properties`, que **não é versionado** (está no `.gitignore`). O arquivo `application.properties` inclui esse profile automaticamente via `spring.profiles.include=secrets`.

## Roadmap

- [x] Nível 1 — Lista de filmes fixa no código (versão terminal)
- [x] Nível 2 — Leitura de filmes via arquivo CSV (versão terminal)
- [x] Nível 3 — Integração com API real, TMDB (versão terminal)
- [x] Nível 4 — Interface web com Spring Boot + HTML/CSS/JS
- [ ] Deploy em produção

## Projeto relacionado

Este projeto evoluiu a partir de uma versão de terminal, feita em Java puro: [EscolhaMeuFilme](https://github.com/matheusposada/EscolhaMeuFilme)