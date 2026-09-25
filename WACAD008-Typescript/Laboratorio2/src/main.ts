// Classe que representa um aluno
class Aluno {
    constructor(
        public id: number,
        public nomeCompleto: string,
        public idade: number,
        public altura: number,
        public peso: number
    ) {}
}

// Classe que representa uma turma
class Turma {
    constructor(
        public id: number,
        public nome: string,
        public listaAlunos: Aluno[] = []
    ) {}

    // Retorna a quantidade de alunos da turma
    getNumAlunos(): number {
        return this.listaAlunos.length;
    }

    // Método para calcular a média de qualquer propriedade numérica
    private calcularMedia(propriedade: 'idade' | 'altura' | 'peso'): number {
        if (this.listaAlunos.length === 0) {
            return 0;
        }
        const soma = this.listaAlunos.reduce(
            (total, aluno) => total + aluno[propriedade],
            0
        );
        return soma / this.listaAlunos.length;
    }

    getMediaIdades(): number {
        return this.calcularMedia('idade');
    }

    getMediaAlturas(): number {
        return this.calcularMedia('altura');
    }

    getMediaPesos(): number {
        return this.calcularMedia('peso');
    }

    // Adiciona um aluno à turma
    adicionarAluno(aluno: Aluno): void {
        this.listaAlunos.push(aluno);
    }

    // Remove um aluno da turma pelo ID
    removerAluno(id: number): void {
        this.listaAlunos = this.listaAlunos.filter(
            aluno => aluno.id !== id
        );
    }

    // Edita os dados de um aluno
    editarAluno(
        id: number,
        nomeCompleto: string,
        idade: number,
        altura: number,
        peso: number
    ): void {
        const aluno = this.listaAlunos.find(aluno => aluno.id === id);
        if (!aluno) return;

        aluno.nomeCompleto = nomeCompleto;
        aluno.idade = idade;
        aluno.altura = altura;
        aluno.peso = peso;
    }
}

// Instância da turma
const turma = new Turma(1, "Turma de Educação Física");

// Elementos do DOM
const form = document.getElementById("form-aluno") as HTMLFormElement;
const inputNome = document.getElementById("nome") as HTMLInputElement;
const inputIdade = document.getElementById("idade") as HTMLInputElement;
const inputAltura = document.getElementById("altura") as HTMLInputElement;
const inputPeso = document.getElementById("peso") as HTMLInputElement;
const listaAlunos = document.getElementById("lista-alunos") as HTMLTableSectionElement;

const numAlunos = document.getElementById("num-alunos") as HTMLElement;
const mediaIdades = document.getElementById("media-idades") as HTMLElement;
const mediaAlturas = document.getElementById("media-alturas") as HTMLElement;
const mediaPesos = document.getElementById("media-pesos") as HTMLElement;

const btnSubmit = document.getElementById("btn-submit") as HTMLButtonElement;
const btnCancelar = document.getElementById("btn-cancelar") as HTMLButtonElement;
const formTitulo = document.getElementById("titulo-form") as HTMLHeadingElement;

// API: Seleção do botão da API
const btnApi = document.getElementById("btn-api") as HTMLButtonElement;

// ID do aluno em edição
let idEmEdicao: number | null = null;

// Atualiza as estatísticas no DOM
function atualizarEstatisticas(): void {
    numAlunos.textContent = turma.getNumAlunos().toString();
    mediaIdades.textContent = turma.getMediaIdades().toFixed(2);
    mediaAlturas.textContent = turma.getMediaAlturas().toFixed(2) + " m";
    mediaPesos.textContent = turma.getMediaPesos().toFixed(2) + " kg";
}

// Reseta o formulário para o estado inicial de inclusão
function resetarFormulario(): void {
    form.reset();
    idEmEdicao = null;
    if (formTitulo) formTitulo.textContent = "Adicionar Aluno";
    btnSubmit.textContent = "Adicionar Aluno";
}

// Carrega os dados do aluno no formulário para edição
function carregarParaEdicao(id: number): void {
    const aluno = turma.listaAlunos.find(a => a.id === id);
    if (!aluno) return;

    idEmEdicao = id;
    inputNome.value = aluno.nomeCompleto;
    inputIdade.value = aluno.idade.toString();
    inputAltura.value = aluno.altura.toString();
    inputPeso.value = aluno.peso.toString();

    if (formTitulo) formTitulo.textContent = "Editar Aluno";
    btnSubmit.textContent = "Salvar Alterações";
    
    // Rola a tela até o formulário
    form.scrollIntoView({ behavior: 'smooth' });
}

// API: Função para buscar alunos da API
async function carregarAlunosAPI(quantidade: number = 1): Promise<void> {
    try {
        if (btnApi) btnApi.disabled = true;

        const response = await fetch(`https://randomuser.me/api/?results=${quantidade}&nat=br`);
        const data = await response.json();

        data.results.forEach((user: any) => {
            const nomeCompleto = `${user.name.first} ${user.name.last}`;
            const idade = user.dob.age;

            // Gera altura e peso fictícios usando os atributos originais do Aluno
            const altura = Number((1.50 + Math.random() * 0.40).toFixed(2));
            const peso = Number((50 + Math.random() * 40).toFixed(2));

            const novoAluno = new Aluno(
                Date.now() + Math.floor(Math.random() * 1000),
                nomeCompleto,
                idade,
                altura,
                peso
            );

            turma.adicionarAluno(novoAluno);
        });

        renderizarAlunos();
    } catch (erro) {
        console.error("Erro ao buscar alunos da API:", erro);
        alert("Erro ao carregar alunos da API.");
    } finally {
        if (btnApi) btnApi.disabled = false;
    }
}

// Renderiza a lista de alunos e atualiza as estatísticas
function renderizarAlunos(): void {
    listaAlunos.innerHTML = "";

    if (turma.listaAlunos.length === 0) {
        listaAlunos.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted">
                    Nenhum aluno cadastrado.
                </td>
            </tr>
        `;
        atualizarEstatisticas();
        return;
    }

    turma.listaAlunos.forEach((aluno, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <th scope="row">${index + 1}</th>
            <td>${aluno.nomeCompleto}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.altura.toFixed(2)} m</td>
            <td>${aluno.peso.toFixed(2)} kg</td>
            <td>
                <button type="button" class="btn btn-warning btn-sm btn-editar">Editar</button>
                <button type="button" class="btn btn-danger btn-sm btn-excluir">Excluir</button>
            </td>
        `;

        tr.querySelector(".btn-editar")?.addEventListener("click", () => carregarParaEdicao(aluno.id));
        tr.querySelector(".btn-excluir")?.addEventListener("click", () => {
            turma.removerAluno(aluno.id);
            renderizarAlunos();
        });

        listaAlunos.appendChild(tr);
    });

    atualizarEstatisticas();
}

// Evento de envio do formulário
form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);

    if (!nome || !idade || !altura || !peso) return;

    if (idEmEdicao !== null) {
        turma.editarAluno(idEmEdicao, nome, idade, altura, peso);
    } else {
        const novoAluno = new Aluno(Date.now(), nome, idade, altura, peso);
        turma.adicionarAluno(novoAluno);
    }

    resetarFormulario();
    renderizarAlunos();
});

// Evento de cancelar/resetar
btnCancelar.addEventListener("click", () => {
    resetarFormulario();
});

// API: Evento de clique do botão da API
btnApi?.addEventListener("click", () => {
    carregarAlunosAPI();
});

// Renderização inicial
renderizarAlunos();
