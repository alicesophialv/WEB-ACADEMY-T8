// Classe que representa um aluno
class Aluno {
    id;
    nomeCompleto;
    idade;
    altura;
    peso;
    constructor(id, nomeCompleto, idade, altura, peso) {
        this.id = id;
        this.nomeCompleto = nomeCompleto;
        this.idade = idade;
        this.altura = altura;
        this.peso = peso;
    }
}
// Classe que representa uma turma
class Turma {
    id;
    nome;
    listaAlunos;
    constructor(id, nome, listaAlunos = []) {
        this.id = id;
        this.nome = nome;
        this.listaAlunos = listaAlunos;
    }
    // Retorna a quantidade de alunos da turma
    getNumAlunos() {
        return this.listaAlunos.length;
    }
    // Método para calcular a média de qualquer propriedade numérica
    calcularMedia(propriedade) {
        if (this.listaAlunos.length === 0) {
            return 0;
        }
        const soma = this.listaAlunos.reduce((total, aluno) => total + aluno[propriedade], 0);
        return soma / this.listaAlunos.length;
    }
    getMediaIdades() {
        return this.calcularMedia('idade');
    }
    getMediaAlturas() {
        return this.calcularMedia('altura');
    }
    getMediaPesos() {
        return this.calcularMedia('peso');
    }
    // Adiciona um aluno à turma
    adicionarAluno(aluno) {
        this.listaAlunos.push(aluno);
    }
    // Remove um aluno da turma pelo ID
    removerAluno(id) {
        this.listaAlunos = this.listaAlunos.filter(aluno => aluno.id !== id);
    }
    // Edita os dados de um aluno
    editarAluno(id, nomeCompleto, idade, altura, peso) {
        const aluno = this.listaAlunos.find(aluno => aluno.id === id);
        if (!aluno)
            return;
        aluno.nomeCompleto = nomeCompleto;
        aluno.idade = idade;
        aluno.altura = altura;
        aluno.peso = peso;
    }
}
// Instância da turma
const turma = new Turma(1, "Turma de Educação Física");
// Elementos do DOM
const form = document.getElementById("form-aluno");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputAltura = document.getElementById("altura");
const inputPeso = document.getElementById("peso");
const listaAlunos = document.getElementById("lista-alunos");
const numAlunos = document.getElementById("num-alunos");
const mediaIdades = document.getElementById("media-idades");
const mediaAlturas = document.getElementById("media-alturas");
const mediaPesos = document.getElementById("media-pesos");
const btnSubmit = document.getElementById("btn-submit");
const btnCancelar = document.getElementById("btn-cancelar");
const formTitulo = document.getElementById("titulo-form");
// API: Seleção do botão da API
const btnApi = document.getElementById("btn-api");
// ID do aluno em edição
let idEmEdicao = null;
// Atualiza as estatísticas no DOM
function atualizarEstatisticas() {
    numAlunos.textContent = turma.getNumAlunos().toString();
    mediaIdades.textContent = turma.getMediaIdades().toFixed(2);
    mediaAlturas.textContent = turma.getMediaAlturas().toFixed(2) + " m";
    mediaPesos.textContent = turma.getMediaPesos().toFixed(2) + " kg";
}
// Reseta o formulário para o estado inicial de inclusão
function resetarFormulario() {
    form.reset();
    idEmEdicao = null;
    if (formTitulo)
        formTitulo.textContent = "Adicionar Aluno";
    btnSubmit.textContent = "Adicionar Aluno";
}
// Carrega os dados do aluno no formulário para edição
function carregarParaEdicao(id) {
    const aluno = turma.listaAlunos.find(a => a.id === id);
    if (!aluno)
        return;
    idEmEdicao = id;
    inputNome.value = aluno.nomeCompleto;
    inputIdade.value = aluno.idade.toString();
    inputAltura.value = aluno.altura.toString();
    inputPeso.value = aluno.peso.toString();
    if (formTitulo)
        formTitulo.textContent = "Editar Aluno";
    btnSubmit.textContent = "Salvar Alterações";
    // Rola a tela até o formulário
    form.scrollIntoView({ behavior: 'smooth' });
}
// API: Função para buscar alunos da API
async function carregarAlunosAPI(quantidade = 1) {
    try {
        if (btnApi)
            btnApi.disabled = true;
        const response = await fetch(`https://randomuser.me/api/?results=${quantidade}&nat=br`);
        const data = await response.json();
        data.results.forEach((user) => {
            const nomeCompleto = `${user.name.first} ${user.name.last}`;
            const idade = user.dob.age;
            // Gera altura e peso fictícios usando os atributos originais do Aluno
            const altura = Number((1.50 + Math.random() * 0.40).toFixed(2));
            const peso = Number((50 + Math.random() * 40).toFixed(2));
            const novoAluno = new Aluno(Date.now() + Math.floor(Math.random() * 1000), nomeCompleto, idade, altura, peso);
            turma.adicionarAluno(novoAluno);
        });
        renderizarAlunos();
    }
    catch (erro) {
        console.error("Erro ao buscar alunos da API:", erro);
        alert("Erro ao carregar alunos da API.");
    }
    finally {
        if (btnApi)
            btnApi.disabled = false;
    }
}
// Renderiza a lista de alunos e atualiza as estatísticas
function renderizarAlunos() {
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
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = inputNome.value.trim();
    const idade = Number(inputIdade.value);
    const altura = Number(inputAltura.value);
    const peso = Number(inputPeso.value);
    if (!nome || !idade || !altura || !peso)
        return;
    if (idEmEdicao !== null) {
        turma.editarAluno(idEmEdicao, nome, idade, altura, peso);
    }
    else {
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
export {};
//# sourceMappingURL=main.js.map