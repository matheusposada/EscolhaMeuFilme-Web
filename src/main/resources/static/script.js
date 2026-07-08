const selectCategoria = document.getElementById('categoria');
const btnSortear = document.getElementById('btnSortear');
const resultado = document.getElementById('resultado');
const mensagemErro = document.getElementById('mensagemErro');

// Ao carregar a página, busca as categorias disponíveis
async function carregarCategorias() {
    try {
        const response = await fetch('/filmes/categorias');
        const categorias = await response.json();

        selectCategoria.innerHTML = '';

        Object.keys(categorias).forEach(categoria => {
            const option = document.createElement('option');
            option.value = categoria;
            option.textContent = categoria;
            selectCategoria.appendChild(option);
        });

    } catch (erro) {
        mostrarErro('Não foi possível carregar as categorias. Verifique se o servidor está rodando.');
    }
}

// Ao clicar em "Sortear", busca um filme da categoria escolhida
async function sortearFilme() {
    const categoria = selectCategoria.value;

    esconder(resultado);
    esconder(mensagemErro);

    try {
        const response = await fetch(`/filmes/sortear?categoria=${categoria}`);

        if (!response.ok) {
            throw new Error('Erro ao buscar filme.');
        }

        const filme = await response.json();
        mostrarFilme(filme);

    } catch (erro) {
        mostrarErro('Não foi possível sortear um filme. Tente novamente.');
    }
}

function mostrarFilme(filme) {
    const ano = filme.dataLancamento ? filme.dataLancamento.substring(0, 4) : 'ano desconhecido';

    document.getElementById('titulo').textContent = filme.titulo;
    document.getElementById('anoNota').textContent = `${ano} — nota ${filme.nota}`;
    document.getElementById('sinopse').textContent = filme.sinopse || 'Sinopse não disponível.';

    mostrar(resultado);
}

function mostrarErro(mensagem) {
    mensagemErro.textContent = mensagem;
    mostrar(mensagemErro);
}

function mostrar(elemento) {
    elemento.classList.remove('escondido');
}

function esconder(elemento) {
    elemento.classList.add('escondido');
}

btnSortear.addEventListener('click', sortearFilme);

carregarCategorias();