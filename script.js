let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona um listener para o input de busca para pesquisar enquanto digita
const inputBusca = document.querySelector('header div input');
inputBusca.addEventListener('input', iniciarBusca);

async function iniciarBusca() {
    // Busca os dados apenas se ainda não foram carregados
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = inputBusca.value.toLowerCase();

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards anteriores antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}
