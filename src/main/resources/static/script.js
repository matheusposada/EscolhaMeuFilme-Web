const selectCategoria = document.getElementById('categoria');
const btnSortear = document.getElementById('btnSortear');
const textoBtn = document.getElementById('textoBtn');
const resultado = document.getElementById('resultado');
const mensagemErro = document.getElementById('mensagemErro');

async function carregarCategorias() {
    try {
        const response = await fetch('/filmes/categorias');
        const categorias = await response.json();

        selectCategoria.innerHTML = '';

        Object.keys(categorias)
            .sort()
            .forEach(categoria => {
                const option = document.createElement('option');
                option.value = categoria;
                option.textContent = capitalizar(categoria);
                selectCategoria.appendChild(option);
            });

    } catch (erro) {
        mostrarErro('Não foi possível carregar as categorias. Verifique se o servidor está rodando.');
    }
}

async function sortearFilme() {
    const categoria = selectCategoria.value;

    esconder(resultado);
    esconder(mensagemErro);
    iniciarCarregamento();

    try {
        const response = await fetch(`/filmes/sortear?categoria=${categoria}`);

        if (!response.ok) {
            throw new Error('Erro ao buscar filme.');
        }

        const filme = await response.json();
        mostrarFilme(filme);

    } catch (erro) {
        mostrarErro('Não foi possível recomendar um filme. Tente novamente.');
    } finally {
        finalizarCarregamento();
    }
}

function mostrarFilme(filme) {
    const ano = filme.dataLancamento ? filme.dataLancamento.substring(0, 4) : 'Ano desconhecido';

    const poster = document.getElementById('poster');
    if (filme.posterUrl) {
        poster.src = filme.posterUrl;
        poster.style.display = 'block';
    } else {
        poster.style.display = 'none';
    }

    document.getElementById('badgeNota').textContent = `⭐ ${filme.nota.toFixed(1)}`;
    document.getElementById('titulo').textContent = filme.titulo;
    document.getElementById('ano').textContent = ano;
    document.getElementById('sinopse').textContent = filme.sinopse || 'Sinopse não disponível.';

    mostrar(resultado);
}

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mostrar(mensagemErro);
}

function iniciarCarregamento() {
    btnSortear.disabled = true;
    textoBtn.textContent = 'Recomendando...';
}

function finalizarCarregamento() {
    btnSortear.disabled = false;
    textoBtn.textContent = 'Recomendar Filme';
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function mostrar(elemento) {
    elemento.classList.remove('escondido');
}

function esconder(elemento) {
    elemento.classList.add('escondido');
}

btnSortear.addEventListener('click', sortearFilme);

carregarCategorias();