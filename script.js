let cardcontainer = document.querySelector(".card-container");
let searchInput = document.querySelector("input[type='text']");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = searchInput.value.toLowerCase();

    const resultadosFiltrados = dados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(resultadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    cardcontainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Ano de criação:</strong> ${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Mais sobre</a> 
         `
        cardcontainer.appendChild(article);
    }
}