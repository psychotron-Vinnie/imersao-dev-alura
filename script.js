let cardContainer = document.querySelector("main section");
let dados = [];

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciarBusca() {
    // 1. Pega o valor digitado no campo de busca, convertendo para minúsculas.
    const termoBusca = document.querySelector(".search-container input").value.toLowerCase();

    // 2. Filtra o array 'dados' para encontrar filmes cujo nome contenha o termo da busca.
    const resultados = dados.filter(filme => {
        const nomeMatch = filme.nome.toLowerCase().includes(termoBusca);
        const descricaoMatch = filme.descrição.toLowerCase().includes(termoBusca);
        const anoMatch = String(filme.ano).includes(termoBusca); // Converte o ano para string para a busca
        return nomeMatch || descricaoMatch || anoMatch;
    });
    // 3. Renderiza os cards com os resultados filtrados.
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    // Limpa o container de cards antes de adicionar os novos
    cardContainer.innerHTML = "";

for (let dado of dados) {
let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
        <img src="${dado.imagem}" alt="Pôster do filme ${dado.nome}">
        <div class="card-content">
            <h2>${dado.nome}</h2>
            <p><strong>Ano:</strong> ${dado.ano}</p>
            <p>${dado.descrição}</p>
            <a href="${dado.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a>
        </div>
    `;

    cardContainer.appendChild(article);
}
}

// Carrega todos os dados e exibe os cards quando a página é carregada pela primeira vez.
carregarDados();
