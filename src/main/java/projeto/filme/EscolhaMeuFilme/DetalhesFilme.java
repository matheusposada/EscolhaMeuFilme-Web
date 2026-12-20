package projeto.filme.EscolhaMeuFilme;

import java.util.List;

public record DetalhesFilme(
        Integer duracaoMinutos,
        List<String> diretores,
        List<Ator> elenco,
        List<Streaming> streamings,
        String ondeAssistirUrl) {
}
