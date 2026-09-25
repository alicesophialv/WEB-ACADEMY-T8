// Interface que define os comportamentos básicos de qualquer produto
interface Produto {
    getModelo(): string;
    getFabricante(): string;
    getValor(): number;
    getTipo(): string;
    getEspecificacao(): string;
}

// Classe TV
class TV implements Produto {
    constructor(
        private modelo: string,
        private resolucao: string,
        private tamanhoPolegadas: number,
        private fabricante: string,
        private valor: number
    ) {}

    public getModelo(): string { return this.modelo; }
    public getFabricante(): string { return this.fabricante; }
    public getValor(): number { return this.valor; }
    public getTipo(): string { return "TV"; }
    public getResolucao(): string { return this.resolucao; }
    public getTamanhoPolegadas(): number { return this.tamanhoPolegadas; }
    public getEspecificacao(): string { return `${this.resolucao} - ${this.tamanhoPolegadas}"`; }
}

// Classe Celular
class Celular implements Produto {
    constructor(
        private modelo: string,
        private memoria: number,
        private fabricante: string,
        private valor: number
    ) {}

    public getModelo(): string { return this.modelo; }
    public getFabricante(): string { return this.fabricante; }
    public getValor(): number { return this.valor; }
    public getTipo(): string { return "Celular"; }
    public getMemoria(): number { return this.memoria; }
    public getEspecificacao(): string { return `${this.memoria} GB`; }
}

// Classe Bicicleta
class Bicicleta implements Produto {
    constructor(
        private modelo: string,
        private tamanhoAro: number,
        private fabricante: string,
        private valor: number
    ) {}

    public getModelo(): string { return this.modelo; }
    public getFabricante(): string { return this.fabricante; }
    public getValor(): number { return this.valor; }
    public getTipo(): string { return "Bicicleta"; }
    public getTamanhoAro(): number { return this.tamanhoAro; }
    public getEspecificacao(): string { return `Aro ${this.tamanhoAro}`; }
}

// Interface do carrinho
interface ICarrinho<T extends Produto> {
    adicionarProduto(produto: T): void;
    removerProduto(index: number): void;
    getProdutos(): T[];
    getNumProdutos(): number;
    getValorTotal(): number;
}

// Classe do carrinho de compras
class Carrinho<T extends Produto> implements ICarrinho<T> {
    private produtos: T[] = [];

    public adicionarProduto(produto: T): void {
        this.produtos.push(produto);
    }

    public removerProduto(index: number): void {
        if (index >= 0 && index < this.produtos.length) {
            this.produtos.splice(index, 1);
        }
    }

    public getProdutos(): T[] {
        return [...this.produtos];
    }

    public getNumProdutos(): number {
        return this.produtos.length;
    }

    public getValorTotal(): number {
        return this.produtos.reduce((total, produto) => total + produto.getValor(), 0);
    }
}

// Instância global do carrinho
const carrinho: ICarrinho<Produto> = new Carrinho<Produto>();

// Mapeamento dos elementos DOM
const form = document.getElementById("form-produto") as HTMLFormElement;
const selectTipo = document.getElementById("tipo") as HTMLSelectElement;
const inputModelo = document.getElementById("modelo") as HTMLInputElement;
const inputFabricante = document.getElementById("fabricante") as HTMLInputElement;
const inputValor = document.getElementById("valor") as HTMLInputElement;

const inputResolucao = document.getElementById("resolucao") as HTMLInputElement;
const inputTamanhoTV = document.getElementById("tamanhoTV") as HTMLInputElement;
const inputMemoria = document.getElementById("memoria") as HTMLInputElement;
const inputAro = document.getElementById("aro") as HTMLInputElement;

const campoTV = document.getElementById("campo-tv") as HTMLDivElement;
const campoCelular = document.getElementById("campo-celular") as HTMLDivElement;
const campoBicicleta = document.getElementById("campo-bicicleta") as HTMLDivElement;

const listaProdutos = document.getElementById("lista-produtos") as HTMLTableSectionElement;
const numProdutos = document.getElementById("num-produtos") as HTMLElement;
const valorTotal = document.getElementById("valor-total") as HTMLElement;

// Atualiza visibilidade e regras de obrigatoriedade dos campos
function atualizarCamposProduto(): void {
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
    } else if (selectTipo.value === "celular") {
        campoCelular.classList.remove("d-none");
        inputMemoria.required = true;
    } else if (selectTipo.value === "bicicleta") {
        campoBicicleta.classList.remove("d-none");
        inputAro.required = true;
    }
}

function atualizarEstatisticas(): void {
    numProdutos.textContent = carrinho.getNumProdutos().toString();
    valorTotal.textContent = carrinho.getValorTotal().toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function renderizarProdutos(): void {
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

function criarProduto(): Produto | null {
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
        if (!resolucao || isNaN(tamanho) || tamanho <= 0) return null;
        return new TV(modelo, resolucao, tamanho, fabricante, valor);
    }

    if (tipo === "celular") {
        const memoria = Number(inputMemoria.value);
        if (isNaN(memoria) || memoria <= 0) return null;
        return new Celular(modelo, memoria, fabricante, valor);
    }

    if (tipo === "bicicleta") {
        const aro = Number(inputAro.value);
        if (isNaN(aro) || aro <= 0) return null;
        return new Bicicleta(modelo, aro, fabricante, valor);
    }

    return null;
}

// Eventos
selectTipo.addEventListener("change", atualizarCamposProduto);

form.addEventListener("reset", () => {
    setTimeout(atualizarCamposProduto, 0);
});

form.addEventListener("submit", (e: Event) => {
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
