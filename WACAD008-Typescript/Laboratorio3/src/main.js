"use strict";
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
    getModelo() {
        return this.modelo;
    }
    getFabricante() {
        return this.fabricante;
    }
    getValor() {
        return this.valor;
    }
    getTipo() {
        return "TV";
    }
    getResolucao() {
        return this.resolucao;
    }
    getTamanhoPolegadas() {
        return this.tamanhoPolegadas;
    }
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
    getModelo() {
        return this.modelo;
    }
    getFabricante() {
        return this.fabricante;
    }
    getValor() {
        return this.valor;
    }
    getTipo() {
        return "Celular";
    }
    getMemoria() {
        return this.memoria;
    }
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
    getModelo() {
        return this.modelo;
    }
    getFabricante() {
        return this.fabricante;
    }
    getValor() {
        return this.valor;
    }
    getTipo() {
        return "Bicicleta";
    }
    getTamanhoAro() {
        return this.tamanhoAro;
    }
}
// Classe genérica do carrinho de compras
class Carrinho {
    produtos = [];
    // Adiciona um produto ao carrinho
    adicionarProduto(produto) {
        this.produtos.push(produto);
    }
    // Retorna a lista de produtos
    getProdutos() {
        return this.produtos;
    }
    // Retorna a quantidade de produtos
    getNumProdutos() {
        return this.produtos.length;
    }
    // Calcula o valor total do carrinho
    getValorTotal() {
        return this.produtos.reduce((total, produto) => total + produto.getValor(), 0);
    }
    // Remove um produto pelo índice
    removerProduto(index) {
        if (index >= 0 && index < this.produtos.length) {
            this.produtos.splice(index, 1);
        }
    }
}
// Criando o carrinho usando a interface Produto
// Isso permite adicionar TV, Celular ou Bicicleta
const carrinho = new Carrinho();
// Elementos do DOM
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
// Mostra somente os campos específicos
// do tipo de produto selecionado
function atualizarCamposProduto() {
    campoTV.classList.add("d-none");
    campoCelular.classList.add("d-none");
    campoBicicleta.classList.add("d-none");
    if (selectTipo.value === "tv") {
        campoTV.classList.remove("d-none");
    }
    if (selectTipo.value === "celular") {
        campoCelular.classList.remove("d-none");
    }
    if (selectTipo.value === "bicicleta") {
        campoBicicleta.classList.remove("d-none");
    }
}
// Atualiza as estatísticas do carrinho
function atualizarEstatisticas() {
    numProdutos.textContent =
        carrinho.getNumProdutos().toString();
    valorTotal.textContent =
        carrinho.getValorTotal().toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}
// Atualiza a tabela de produtos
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
        let especificacao = "";
        if (produto instanceof TV) {
            especificacao =
                `${produto.getResolucao()} - ${produto.getTamanhoPolegadas()}"`;
        }
        if (produto instanceof Celular) {
            especificacao =
                `${produto.getMemoria()} GB`;
        }
        if (produto instanceof Bicicleta) {
            especificacao =
                `Aro ${produto.getTamanhoAro()}`;
        }
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <th scope="row">${index + 1}</th>

            <td>${produto.getTipo()}</td>

            <td>${produto.getModelo()}</td>

            <td>${especificacao}</td>

            <td>${produto.getFabricante()}</td>

            <td>
                ${produto.getValor().toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })}
            </td>

            <td>
                <button
                    type="button"
                    class="btn btn-danger btn-sm btn-excluir">
                    Excluir
                </button>
            </td>
        `;
        // Evento do botão de excluir
        const botaoExcluir = tr.querySelector(".btn-excluir");
        botaoExcluir?.addEventListener("click", () => {
            carrinho.removerProduto(index);
            renderizarProdutos();
        });
        listaProdutos.appendChild(tr);
    });
    atualizarEstatisticas();
}
// Limpa o formulário
function resetarFormulario() {
    form.reset();
    atualizarCamposProduto();
}
// Cria o produto de acordo com o tipo selecionado
function criarProduto() {
    const tipo = selectTipo.value;
    const modelo = inputModelo.value.trim();
    const fabricante = inputFabricante.value.trim();
    const valor = Number(inputValor.value);
    // Validação dos campos gerais
    if (!tipo) {
        alert("Selecione o tipo de produto.");
        return null;
    }
    if (!modelo) {
        alert("Informe o modelo do produto.");
        return null;
    }
    if (!fabricante) {
        alert("Informe o fabricante.");
        return null;
    }
    if (!valor || valor <= 0) {
        alert("Informe um valor válido.");
        return null;
    }
    // Criação da TV
    if (tipo === "tv") {
        const resolucao = inputResolucao.value.trim();
        const tamanho = Number(inputTamanhoTV.value);
        if (!resolucao) {
            alert("Informe a resolução da TV.");
            return null;
        }
        if (!tamanho || tamanho <= 0) {
            alert("Informe um tamanho válido para a TV.");
            return null;
        }
        return new TV(modelo, resolucao, tamanho, fabricante, valor);
    }
    // Criação do Celular
    if (tipo === "celular") {
        const memoria = Number(inputMemoria.value);
        if (!memoria || memoria <= 0) {
            alert("Informe uma memória válida.");
            return null;
        }
        return new Celular(modelo, memoria, fabricante, valor);
    }
    // Criação da Bicicleta
    if (tipo === "bicicleta") {
        const aro = Number(inputAro.value);
        if (!aro || aro <= 0) {
            alert("Informe um tamanho de aro válido.");
            return null;
        }
        return new Bicicleta(modelo, aro, fabricante, valor);
    }
    return null;
}
// Ao alterar o tipo de produto
selectTipo.addEventListener("change", atualizarCamposProduto);
// Ao enviar o formulário
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const produto = criarProduto();
    if (!produto) {
        return;
    }
    carrinho.adicionarProduto(produto);
    renderizarProdutos();
    resetarFormulario();
});
// Estado inicial
atualizarCamposProduto();
renderizarProdutos();
