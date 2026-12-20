package projeto.filme.EscolhaMeuFilme;

public class Filme {
    private final String titulo;
    private final String dataLancamento;
    private final double nota;
    private final String sinopse;
    private final String posterUrl;
    private final String backdropUrl;

    public Filme(String titulo, String dataLancamento, double nota, String sinopse, String posterUrl, String backdropUrl) {
        this.titulo = titulo;
        this.dataLancamento = dataLancamento;
        this.nota = nota;
        this.sinopse = sinopse;
        this.posterUrl = posterUrl;
        this.backdropUrl = backdropUrl;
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

    @Override
    public String toString() {
        String ano = dataLancamento != null && dataLancamento.length() >= 4
                ? dataLancamento.substring(0, 4)
                : "ano desconhecido";

        String sinopseFormatada = (sinopse == null || sinopse.isBlank())
                ? "Sinopse não disponível."
                : sinopse;

        return titulo + " (" + ano + ") — nota " + nota
                + "\n📝 " + sinopseFormatada;
    }
}
