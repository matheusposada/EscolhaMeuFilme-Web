package projeto.filme.EscolhaMeuFilme;

public class Filme {
    private final int id;
    private final String titulo;
    private final String dataLancamento;
    private final double nota;
    private final String sinopse;
    private final String posterUrl;
    private final String backdropUrl;
    private final DetalhesFilme detalhes;

    public Filme(int id, String titulo, String dataLancamento, double nota, String sinopse,
                 String posterUrl, String backdropUrl, DetalhesFilme detalhes) {
        this.id = id;
        this.titulo = titulo;
        this.dataLancamento = dataLancamento;
        this.nota = nota;
        this.sinopse = sinopse;
        this.posterUrl = posterUrl;
        this.backdropUrl = backdropUrl;
        this.detalhes = detalhes;
    }

    public Filme comDetalhes(DetalhesFilme novosDetalhes) {
        return new Filme(id, titulo, dataLancamento, nota, sinopse, posterUrl, backdropUrl, novosDetalhes);
    }

    public int getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDataLancamento() {
        return dataLancamento;
    }

    public double getNota() {
        return nota;
    }

    public String getSinopse() {
        return sinopse;
    }

    public String getPosterUrl() {
        return posterUrl;
    }

    public String getBackdropUrl() {
        return backdropUrl;
    }

    public DetalhesFilme getDetalhes() {
        return detalhes;
    }
}
