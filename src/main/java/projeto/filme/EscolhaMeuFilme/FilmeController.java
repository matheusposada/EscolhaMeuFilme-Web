package projeto.filme.EscolhaMeuFilme;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

@RestController
@RequestMapping("/filmes")
public class FilmeController {

    private final TmdbClient tmdbClient;
    private final Random random = new Random();

    public FilmeController(TmdbClient tmdbClient) {
        this.tmdbClient = tmdbClient;
    }

    @GetMapping("/categorias")
    public Map<String, Integer> listarCategorias() {
        return tmdbClient.buscarGeneros();
    }

    @GetMapping("/destaques")
    public List<Destaque> listarDestaques() {
        return tmdbClient.buscarDestaques();
    }

    @GetMapping("/streamings")
    public List<Streaming> listarStreamings() {
        return tmdbClient.buscarStreamingsPrincipais();
    }

    @GetMapping("/sortear")
    public Filme sortearFilme(@RequestParam String categoria,
                              @RequestParam(defaultValue = "") List<Integer> streamings,
                              @RequestParam(defaultValue = "") List<Integer> excluir) {
        Map<String, Integer> generos = tmdbClient.buscarGeneros();

        String categoriaNormalizada = categoria.trim().toLowerCase();

        if (!generos.containsKey(categoriaNormalizada)) {
            throw new RuntimeException("Categoria não encontrada: " + categoria);
        }

        int idGenero = generos.get(categoriaNormalizada);
        List<Filme> filmes = tmdbClient.buscarFilmesPorGenero(idGenero, streamings);

        if (filmes.isEmpty()) {
            // 404 em vez de 500: com filtro de streaming, ficar sem filmes é um resultado esperado, não uma falha.
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nenhum filme encontrado para essa categoria.");
        }

        List<Filme> candidatos = removerJaVistos(filmes, excluir);
        Filme sorteado = candidatos.get(random.nextInt(candidatos.size()));
        return sorteado.comDetalhes(buscarDetalhesOuNulo(sorteado.getId()));
    }

    private List<Filme> removerJaVistos(List<Filme> filmes, List<Integer> idsJaVistos) {
        Set<Integer> jaVistos = Set.copyOf(idsJaVistos);
        List<Filme> naoVistos = filmes.stream()
                .filter(filme -> !jaVistos.contains(filme.getId()))
                .toList();
        return naoVistos.isEmpty() ? removerUltimoVisto(filmes, idsJaVistos) : naoVistos;
    }

    // Todos já saíram: o sorteio recomeça entre todos, mas sem repetir o filme que está na tela (o último da lista).
    private List<Filme> removerUltimoVisto(List<Filme> filmes, List<Integer> idsJaVistos) {
        if (filmes.size() == 1) {
            return filmes;
        }
        int ultimoVisto = idsJaVistos.get(idsJaVistos.size() - 1);
        return filmes.stream()
                .filter(filme -> filme.getId() != ultimoVisto)
                .toList();
    }

    // Elenco e streaming são um extra: se essa chamada falhar, o filme sorteado ainda é devolvido.
    private DetalhesFilme buscarDetalhesOuNulo(int idFilme) {
        try {
            return tmdbClient.buscarDetalhes(idFilme);
        } catch (RuntimeException e) {
            return null;
        }
    }
}
