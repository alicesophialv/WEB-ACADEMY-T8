// Classe TV
class TV {
    modelo;
    resolucao;
    tamanhoPolegadas;
    fabricante;
    valor;
    constructor(modelo, resolucao, tamanhoPolegadas, fabricante, valor) {
        this.modelo = modelo;
        this.resolucao = resolucao;
        this.tamanhoPolegadas = tamanhoPolegadas;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getModelo() { return this.modelo; }
    getFabricante() { return this.fabricante; }
    getValor() { return this.valor; }
    getTipo() { return "TV"; }
    getResolucao() { return this.resolucao; }
    getTamanhoPolegadas() { return this.tamanhoPolegadas; }
    getEspecificacao() { return `${this.resolucao} - ${this.tamanhoPolegadas}"`; }
}
// Classe Celular
class Celular {
    modelo;
    memoria;
    fabricante;
    valor;
    constructor(modelo, memoria, fabricante, valor) {
        this.modelo = modelo;
        this.memoria = memoria;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getModelo() { return this.modelo; }
    getFabricante() { return this.fabricante; }
    getValor() { return this.valor; }
    getTipo() { return "Celular"; }
    getMemoria() { return this.memoria; }
    getEspecificacao() { return `${this.memoria} GB`; }
}
// Classe Bicicleta
class Bicicleta {
    modelo;
    tamanhoAro;
    fabricante;
    valor;
    constructor(modelo, tamanhoAro, fabricante, valor) {
        this.modelo = modelo;
        this.tamanhoAro = tamanhoAro;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getModelo() { return this.modelo; }
    getFabricante() { return this.fabricante; }
    getValor() { return this.valor; }
    getTipo() { return "Bicicleta"; }
    getTamanhoAro() { return this.tamanhoAro; }
    getEspecificacao() { return `Aro ${this.tamanhoAro}`; }
}
// Classe do carrinho de compras
class Carrinho {
    produtos = [];
    adicionarProduto(produto) {
        this.produtos.push(produto);
    }
    removerProduto(index) {
        if (index >= 0 && index < this.produtos.length) {
            this.produtos.splice(index, 1);
        }
    }
    getProdutos() {
        return [...this.produtos];
    }
    getNumProdutos() {
        return this.produtos.length;
    }
    getValorTotal() {
        return this.produtos.reduce((total, produto) => total + produto.getValor(), 0);
    }
}
// Instância global do carrinho
const carrinho = new Carrinho();
// Mapeamento dos elementos DOM
const form = document.getElementById("form-produto");
const selectTipo = document.getElementById("tipo");
const inputModelo = document.getElementById("modelo");
const inputFabricante = document.getElementById("fabricante");
const inputValor = document.getElementById("valor");
const inputResolucao = document.getElementById("resolucao");
const inputTamanhoTV = document.getElementById("tamanhoTV");
const inputMemoria = document.getElementById("memoria");
const inputAro = document.getElementById("aro");
const campoTV = document.getElementById("campo-tv");
const campoCelular = document.getElementById("campo-celular");
const campoBicicleta = document.getElementById("campo-bicicleta");
const listaProdutos = document.getElementById("lista-produtos");
const numProdutos = document.getElementById("num-produtos");
const valorTotal = document.getElementById("valor-total");
// Atualiza visibilidade e regras de obrigatoriedade dos campos
function atualizarCamposProduto() {
    campoTV.classList.add("d-none");
    campoCelular.classList.add("d-none");
    campoBicicleta.classList.add("d-none");
    // Desativa obrigatoriedade de todos os campos específicos
    inputResolucao.required = false;
    inputTamanhoTV.required = false;
    inputMemoria.required = false;
    inputAro.required = false;
    // Ativa obrigatoriedade apenas dos campos visíveis
    if (selectTipo.value === "tv") {
        campoTV.classList.remove("d-none");
        inputResolucao.required = true;
        inputTamanhoTV.required = true;
    }
    else if (selectTipo.value === "celular") {
        campoCelular.classList.remove("d-none");
        inputMemoria.required = true;
    }
    else if (selectTipo.value === "bicicleta") {
        campoBicicleta.classList.remove("d-none");
        inputAro.required = true;
    }
}
function atualizarEstatisticas() {
    numProdutos.textContent = carrinho.getNumProdutos().toString();
    valorTotal.textContent = carrinho.getValorTotal().toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
function renderizarProdutos() {
    listaProdutos.innerHTML = "";
    if (carrinho.getNumProdutos() === 0) {
        listaProdutos.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted">
                    Nenhum produto no carrinho.
                </td>
            </tr>
        `;
        atualizarEstatisticas();
        return;
    }
    carrinho.getProdutos().forEach((produto, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <th scope="row">${index + 1}</th>
            <td>${produto.getTipo()}</td>
            <td>${produto.getModelo()}</td>
            <td>${produto.getEspecificacao()}</td>
            <td>${produto.getFabricante()}</td>
            <td>${produto.getValor().toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
            <td>
                <button type="button" class="btn btn-danger btn-sm btn-excluir">
                    Excluir
                </button>
            </td>
        `;
        tr.querySelector(".btn-excluir")?.addEventListener("click", () => {
            carrinho.removerProduto(index);
            renderizarProdutos();
        });
        listaProdutos.appendChild(tr);
    });
    atualizarEstatisticas();
}
function criarProduto() {
    const tipo = selectTipo.value;
    const modelo = inputModelo.value.trim();
    const fabricante = inputFabricante.value.trim();
    const valor = Number(inputValor.value);
    if (!modelo || !fabricante || isNaN(valor) || valor <= 0) {
        return null;
    }
    if (tipo === "tv") {
        const resolucao = inputResolucao.value.trim();
        const tamanho = Number(inputTamanhoTV.value);
        if (!resolucao || isNaN(tamanho) || tamanho <= 0)
            return null;
        return new TV(modelo, resolucao, tamanho, fabricante, valor);
    }
    if (tipo === "celular") {
        const memoria = Number(inputMemoria.value);
        if (isNaN(memoria) || memoria <= 0)
            return null;
        return new Celular(modelo, memoria, fabricante, valor);
    }
    if (tipo === "bicicleta") {
        const aro = Number(inputAro.value);
        if (isNaN(aro) || aro <= 0)
            return null;
        return new Bicicleta(modelo, aro, fabricante, valor);
    }
    return null;
}
// Eventos
selectTipo.addEventListener("change", atualizarCamposProduto);
form.addEventListener("reset", () => {
    setTimeout(atualizarCamposProduto, 0);
});
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const produto = criarProduto();
    if (!produto) {
        alert("Preencha todos os campos corretamente antes de adicionar!");
        return;
    }
    carrinho.adicionarProduto(produto);
    form.reset();
    atualizarCamposProduto();
    renderizarProdutos();
});
// Inicialização
atualizarCamposProduto();
renderizarProdutos();
export {};
//# sourceMappingURL=main.js.map