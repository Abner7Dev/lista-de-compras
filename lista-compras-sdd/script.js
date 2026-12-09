const form = document.getElementById("form-compra");
const input = document.getElementById("nome-produto");
const lista = document.getElementById("lista-produtos");
const mensagemVazia = document.getElementById("mensagem-vazia");


const CHAVE = "lista-compras-sdd";


function carregarProdutos() {
    try {
        const dados = localStorage.getItem(CHAVE);

        if (!dados) {
            return [];
        }

        const resultado = JSON.parse(dados);

        if (!Array.isArray(resultado)) {
            return [];
        }

        return resultado.filter(produto =>
            produto &&
            typeof produto.id === "string" &&
            typeof produto.name === "string" &&
            typeof produto.purchased === "boolean"
        );

    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        return [];
    }
}

let produtos = carregarProdutos();


function salvarProdutos() {
    try {
        localStorage.setItem(CHAVE, JSON.stringify(produtos));
    } catch (erro) {
        console.error("Erro ao salvar produtos:", erro);
        alert("Não foi possível salvar os produtos no navegador.");
    }
}

function renderizarLista() {
    lista.innerHTML = "";

    mensagemVazia.hidden = produtos.length > 0;

    produtos.forEach(produto => {
        const item = document.createElement("li");
        item.className = "item";

        if (produto.purchased) {
            item.classList.add("comprado");
        }

       
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = produto.purchased;

        checkbox.setAttribute(
            "aria-label",
            `Marcar ${produto.name} como comprado`
        );

        checkbox.addEventListener("change", () => {
            produto.purchased = checkbox.checked;

            salvarProdutos();
            renderizarLista();
        });

   
        const nome = document.createElement("span");
        nome.textContent = produto.name;


        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "botao-excluir";

        excluir.setAttribute(
            "aria-label",
            `Excluir ${produto.name}`
        );

        excluir.addEventListener("click", () => {
            produtos = produtos.filter(
                p => p.id !== produto.id
            );

            salvarProdutos();
            renderizarLista();
        });

    
        item.appendChild(checkbox);
        item.appendChild(nome);
        item.appendChild(excluir);

        lista.appendChild(item);
    });
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const nome = input.value.trim();

    if (nome === "") {
        input.focus();
        return;
    }

   
    const produto = {
        id: crypto.randomUUID(),
        name: nome,
        purchased: false
    };


    produtos.push(produto);


    salvarProdutos();
    renderizarLista();

 
    input.value = "";
    input.focus();
});


renderizarLista();