package projeto.filme.EscolhaMeuFilme;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/filmes")
public class FilmeController {

    private final TmdbClient tmdbClient;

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
                              @RequestParam(defaultValue = "") List<Integer> streamings) {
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

        Random random = new Random();
        Filme sorteado = filmes.get(random.nextInt(filmes.size()));
        return sorteado.comDetalhes(buscarDetalhesOuNulo(sorteado.getId()));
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
