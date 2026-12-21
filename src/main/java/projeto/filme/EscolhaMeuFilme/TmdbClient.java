package projeto.filme.EscolhaMeuFilme;


import com.google.gson.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class TmdbClient {

    private static final String API_BASE_URL = "https://api.themoviedb.org/3";
    private static final String POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";
    private static final String POSTER_PEQUENO_BASE_URL = "https://image.tmdb.org/t/p/w342";
    private static final String BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/w1280";
    private static final String FOTO_ATOR_BASE_URL = "https://image.tmdb.org/t/p/w185";
    private static final String LOGO_STREAMING_BASE_URL = "https://image.tmdb.org/t/p/w92";
    private static final int PAGINAS_POR_GENERO = 3;
    private static final int TAMANHO_ELENCO = 6;
    private static final String PAIS_STREAMING = "BR";
    private static final String CARGO_DIRETOR = "Director";
    // Lista curta e na ordem de exibição: o TMDB tem 91 serviços no Brasil, muitos pequenos ou só de aluguel.
    private static final int NETFLIX = 8;
    private static final int PRIME_VIDEO = 119;
    private static final int DISNEY_PLUS = 337;
    private static final int HBO_MAX = 1899;
    private static final int GLOBOPLAY = 307;
    private static final int APPLE_TV = 350;
    private static final int PARAMOUNT_PLUS = 531;
    private static final int CLARO_VIDEO = 167;
    private static final int CRUNCHYROLL = 283;
    private static final int MUBI = 11;
    private static final List<Integer> STREAMINGS_PRINCIPAIS = List.of(
            NETFLIX, PRIME_VIDEO, DISNEY_PLUS, HBO_MAX, GLOBOPLAY,
            APPLE_TV, PARAMOUNT_PLUS, CLARO_VIDEO, CRUNCHYROLL, MUBI);
    // Barra vertical codificada: o TMDB a lê como "ou", e URI.create recusa o caractere puro.
    private static final String SEPARADOR_OU = "%7C";

    private final HttpClient client = HttpClient.newHttpClient();
    private final String apiKey;

    public TmdbClient(@Value("${tmdb.api.key}") String apiKey) {
        this.apiKey = apiKey;
    }

    public Map<String, Integer> buscarGeneros() {
        String url = API_BASE_URL + "/genre/movie/list?api_key=" + apiKey + "&language=pt-BR";
        String corpo = fazerRequisicao(url);

        JsonObject json = JsonParser.parseString(corpo).getAsJsonObject();
        JsonArray listaGeneros = json.getAsJsonArray("genres");

        Map<String, Integer> generos = new HashMap<>();
        for (JsonElement el : listaGeneros) {
            JsonObject genero = el.getAsJsonObject();
            String nome = genero.get("name").getAsString().toLowerCase();
            int id = genero.get("id").getAsInt();
            generos.put(nome, id);
        }
        return generos;
    }

    public List<Filme> buscarFilmesPorGenero(int idGenero, List<Integer> idsStreamings) {
        String filtroStreamings = montarFiltroStreamings(idsStreamings);
        List<Filme> filmes = new ArrayList<>();
        for (int pagina = 1; pagina <= PAGINAS_POR_GENERO; pagina++) {
            filmes.addAll(buscarFilmesDaPagina(idGenero, filtroStreamings, pagina));
        }
        return filmes;
    }

    public List<Streaming> buscarStreamingsPrincipais() {
        String url = API_BASE_URL + "/watch/providers/movie?api_key=" + apiKey
                + "&language=pt-BR"
                + "&watch_region=" + PAIS_STREAMING;

        Map<Integer, Streaming> porId = new HashMap<>();
        for (JsonElement el : buscarResultados(url)) {
            Streaming streaming = converterStreaming(el.getAsJsonObject());
            porId.put(streaming.id(), streaming);
        }
        return STREAMINGS_PRINCIPAIS.stream()
                .filter(porId::containsKey)
                .map(porId::get)
                .toList();
    }

    private String montarFiltroStreamings(List<Integer> idsStreamings) {
        if (idsStreamings.isEmpty()) {
            return "";
        }
        String ids = idsStreamings.stream().map(String::valueOf).collect(Collectors.joining(SEPARADOR_OU));
        return "&watch_region=" + PAIS_STREAMING
                + "&with_watch_monetization_types=flatrate"
                + "&with_watch_providers=" + ids;
    }

    public List<Destaque> buscarDestaques() {
        String url = API_BASE_URL + "/trending/movie/week?api_key=" + apiKey + "&language=pt-BR";

        List<Destaque> destaques = new ArrayList<>();
        for (JsonElement el : buscarResultados(url)) {
            JsonObject filmeJson = el.getAsJsonObject();
            String posterPath = lerTextoOuNulo(filmeJson, "poster_path");
            if (posterPath != null) {
                destaques.add(new Destaque(filmeJson.get("title").getAsString(), POSTER_PEQUENO_BASE_URL + posterPath));
            }
        }
        return destaques;
    }

    public DetalhesFilme buscarDetalhes(int idFilme) {
        String url = API_BASE_URL + "/movie/" + idFilme + "?api_key=" + apiKey
                + "&language=pt-BR"
                + "&append_to_response=credits,watch/providers";
        JsonObject json = JsonParser.parseString(fazerRequisicao(url)).getAsJsonObject();
        JsonObject creditos = json.getAsJsonObject("credits");
        JsonObject provedores = lerProvedoresDoPais(json.getAsJsonObject("watch/providers"));

        return new DetalhesFilme(
                lerDuracao(json),
                lerDiretores(creditos.getAsJsonArray("crew")),
                lerElenco(creditos.getAsJsonArray("cast")),
                lerStreamings(provedores),
                lerTextoOuNulo(provedores, "link"));
    }

    private Integer lerDuracao(JsonObject json) {
        JsonElement duracao = json.get("runtime");
        // O TMDB manda 0 quando não sabe a duração.
        boolean semDuracao = duracao == null || duracao.isJsonNull() || duracao.getAsInt() == 0;
        return semDuracao ? null : duracao.getAsInt();
    }

    private List<String> lerDiretores(JsonArray equipe) {
        List<String> diretores = new ArrayList<>();
        for (JsonElement el : equipe) {
            JsonObject pessoa = el.getAsJsonObject();
            if (CARGO_DIRETOR.equals(lerTextoOuNulo(pessoa, "job"))) {
                diretores.add(pessoa.get("name").getAsString());
            }
        }
        return diretores;
    }

    private List<Ator> lerElenco(JsonArray elencoJson) {
        List<Ator> elenco = new ArrayList<>();
        int quantidade = Math.min(TAMANHO_ELENCO, elencoJson.size());
        for (int i = 0; i < quantidade; i++) {
            elenco.add(converterAtor(elencoJson.get(i).getAsJsonObject()));
        }
        return elenco;
    }

    private Ator converterAtor(JsonObject atorJson) {
        return new Ator(
                atorJson.get("name").getAsString(),
                lerTextoOuNulo(atorJson, "character"),
                montarUrlImagem(FOTO_ATOR_BASE_URL, lerTextoOuNulo(atorJson, "profile_path")));
    }

    private JsonObject lerProvedoresDoPais(JsonObject provedoresJson) {
        JsonObject porPais = provedoresJson.getAsJsonObject("results");
        return porPais.has(PAIS_STREAMING) ? porPais.getAsJsonObject(PAIS_STREAMING) : new JsonObject();
    }

    // "flatrate" é a lista de serviços por assinatura; aluguel e compra ficam na página do link.
    private List<Streaming> lerStreamings(JsonObject provedores) {
        List<Streaming> streamings = new ArrayList<>();
        if (!provedores.has("flatrate")) {
            return streamings;
        }
        for (JsonElement el : provedores.getAsJsonArray("flatrate")) {
            streamings.add(converterStreaming(el.getAsJsonObject()));
        }
        return streamings;
    }

    private Streaming converterStreaming(JsonObject provedor) {
        return new Streaming(
                provedor.get("provider_id").getAsInt(),
                provedor.get("provider_name").getAsString(),
                montarUrlImagem(LOGO_STREAMING_BASE_URL, lerTextoOuNulo(provedor, "logo_path")));
    }

    private List<Filme> buscarFilmesDaPagina(int idGenero, String filtroStreamings, int pagina) {
        String url = API_BASE_URL + "/discover/movie?api_key=" + apiKey
                + "&language=pt-BR"
                + "&with_genres=" + idGenero
                + "&sort_by=popularity.desc"
                + "&vote_count.gte=100"
                + filtroStreamings
                + "&page=" + pagina;

        List<Filme> filmes = new ArrayList<>();
        for (JsonElement el : buscarResultados(url)) {
            JsonObject filmeJson = el.getAsJsonObject();
            if (!pareceTerCaracteresNaoLatinos(filmeJson.get("title").getAsString())) {
                filmes.add(converterFilme(filmeJson));
            }
        }
        return filmes;
    }

    private Filme converterFilme(JsonObject filmeJson) {
        double nota = filmeJson.has("vote_average")
                ? filmeJson.get("vote_average").getAsDouble()
                : 0.0;

        return new Filme(
                filmeJson.get("id").getAsInt(),
                filmeJson.get("title").getAsString(),
                lerTextoOuNulo(filmeJson, "release_date"),
                nota,
                lerTextoOuNulo(filmeJson, "overview"),
                montarUrlImagem(POSTER_BASE_URL, lerTextoOuNulo(filmeJson, "poster_path")),
                montarUrlImagem(BACKDROP_BASE_URL, lerTextoOuNulo(filmeJson, "backdrop_path")),
                null);
    }

    private JsonArray buscarResultados(String url) {
        String corpo = fazerRequisicao(url);
        return JsonParser.parseString(corpo).getAsJsonObject().getAsJsonArray("results");
    }

    private String lerTextoOuNulo(JsonObject json, String campo) {
        JsonElement valor = json.get(campo);
        return valor == null || valor.isJsonNull() ? null : valor.getAsString();
    }

    private String montarUrlImagem(String baseUrl, String caminho) {
        return caminho == null ? null : baseUrl + caminho;
    }

    private boolean pareceTerCaracteresNaoLatinos(String titulo) {
        for (char c : titulo.toCharArray()) {
            Character.UnicodeScript script = Character.UnicodeScript.of(c);
            if (script != Character.UnicodeScript.LATIN
                    && script != Character.UnicodeScript.COMMON) {
                return true;
            }
        }
        return false;
    }

    private String fazerRequisicao(String url) {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .GET()
                    .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                throw new RuntimeException("A API retornou um erro (código " + response.statusCode() + "). Verifique sua API key.");
            }

            return response.body();

        } catch (IOException e) {
            throw new RuntimeException("Não foi possível conectar à internet. Verifique sua conexão e tente novamente.");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new RuntimeException("A requisição foi interrompida.");
        }
    }
}
