package projeto.filme.EscolhaMeuFilme;

import java.time.Duration;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class ConfiguracaoWeb implements WebMvcConfigurer {

    // O Vite põe um hash no nome de cada arquivo de /assets: conteúdo novo ganha nome novo,
    // então o navegador pode guardar esses arquivos por um ano. O index.html fica de fora.
    private static final Duration DURACAO_CACHE_ASSETS = Duration.ofDays(365);

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/assets/**")
                .addResourceLocations("classpath:/static/assets/")
                .setCacheControl(CacheControl.maxAge(DURACAO_CACHE_ASSETS).cachePublic().immutable());
    }
}
