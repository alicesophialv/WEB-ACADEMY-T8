// Definindo a tupla "Lembrete"
// [id, titulo, dataHoraInsercao, descricao, dataLimite]
type Lembrete = [
    number,
    string,
    Date,
    string | undefined,
    Date | undefined
];

// Array de tuplas do tipo "Lembrete"
let lembretes: Lembrete[] = [];

// Armazena o ID do lembrete em edição ou null
let idEmEdicao: number | null = null;


// Elementos do DOM
const form = document.getElementById("form-lembrete") as HTMLFormElement;
const inputTitulo = document.getElementById("titulo") as HTMLInputElement;
const inputDataLimite = document.getElementById("dataLimite") as HTMLInputElement;
const inputDescricao = document.getElementById("descricao") as HTMLTextAreaElement;

const btnSubmit = document.getElementById("btn-submit") as HTMLButtonElement;
const btnCancelar = document.getElementById("btn-cancelar") as HTMLButtonElement;

const listaLembretes = document.getElementById("lista-lembretes") as HTMLTableSectionElement;
const modalTitulo = document.getElementById("modalLembreteLabel") as HTMLHeadingElement;
const modalLembrete = document.getElementById("modalLembrete") as HTMLDivElement;

// Funções CRUD

// Criar um lembrete
function adicionarLembrete(
    titulo: string,
    descricao?: string,
    dataLimite?: Date
): void {

    const novoLembrete: Lembrete = [
        Date.now(),
        titulo,
        new Date(),
        descricao,
        dataLimite
    ];

    lembretes.push(novoLembrete);
}


// Editar um lembrete
function editarLembrete(
    id: number,
    titulo: string,
    descricao?: string,
    dataLimite?: Date
): void {

    const index = lembretes.findIndex(
        lembrete => lembrete[0] === id
    );

    if (index === -1) return;

    const itemAntigo = lembretes[index];

    if (!itemAntigo) return;

    const lembreteAtualizado: Lembrete = [
        itemAntigo[0],      // id
        titulo,             // novo título
        itemAntigo[2],      // mantém data de inserção
        descricao,          // nova descrição
        dataLimite          // nova data limite
    ];

    lembretes[index] = lembreteAtualizado;
}


// Deletar um lembrete
function removerLembrete(id: number): void {

    lembretes = lembretes.filter(
        lembrete => lembrete[0] !== id
    );

    renderizarLembretes();
}


// Carregar lembrete para edição
function carregarParaEdicao(id: number): void {

    const lembrete = lembretes.find(
        lembrete => lembrete[0] === id
    );

    if (!lembrete) return;

    idEmEdicao = id;

    inputTitulo.value = lembrete[1];
    inputDescricao.value = lembrete[3] || "";

    if (lembrete[4]) {

        // Formata Date para yyyy-MM-ddThh:mm
        // exigido pelo input datetime-local
        const localIso = new Date(
            lembrete[4].getTime() -
            (lembrete[4].getTimezoneOffset() * 60000)
        )
            .toISOString()
            .slice(0, 16);

        inputDataLimite.value = localIso;

    } else {

        inputDataLimite.value = "";
    }

    modalTitulo.textContent = "Editar Lembrete";
    btnSubmit.textContent = "Salvar Alterações";
}


// Reseta o formulário
function resetarFormulario(): void {

    form.reset();

    idEmEdicao = null;

    modalTitulo.textContent = "Adicionar Lembrete";
    btnSubmit.textContent = "Adicionar Lembrete";
}


// Atualiza a tabela
function renderizarLembretes(): void {

    listaLembretes.innerHTML = "";

    if (lembretes.length === 0) {

        listaLembretes.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted">
                    Nenhum lembrete cadastrado.
                </td>
            </tr>
        `;

        return;
    }

    lembretes.forEach((lembrete, index) => {

        const tr = document.createElement("tr");

        const dataInsercaoFormatada =
            lembrete[2].toLocaleString("pt-BR");

        const dataLimiteFormatada =
            lembrete[4]
                ? lembrete[4].toLocaleString("pt-BR")
                : "Sem data limite";

        tr.innerHTML = `
            <th scope="row">${index + 1}</th>

            <td>${lembrete[1]}</td>

            <td>
                ${lembrete[3] || "Sem descrição"}
            </td>

            <td>
                ${dataInsercaoFormatada}
            </td>

            <td>
                ${dataLimiteFormatada}
            </td>

            <td>
                <button
                    type="button"
                    class="btn btn-warning btn-sm btn-editar"
                    data-bs-toggle="modal"
                    data-bs-target="#modalLembrete">
                    Editar
                </button>

                <button
                    type="button"
                    class="btn btn-danger btn-sm btn-excluir">
                    Excluir
                </button>
            </td>
        `;

        // Evento do botão "Editar"
        tr.querySelector(".btn-editar")?.addEventListener(
            "click",
            () => carregarParaEdicao(lembrete[0])
        );

        // Evento do botão "Excluir"
        tr.querySelector(".btn-excluir")?.addEventListener(
            "click",
            () => removerLembrete(lembrete[0])
        );

        listaLembretes.appendChild(tr);
    });
}


// ==========================
// Event Listeners
// ==========================

// Envio do formulário
form.addEventListener("submit", (e: Event) => {

    e.preventDefault();

    const titulo = inputTitulo.value.trim();

    const descricao =
        inputDescricao.value.trim() || undefined;

    const dataLimite =
        inputDataLimite.value
            ? new Date(inputDataLimite.value)
            : undefined;

    // Impede cadastro sem título
    if (!titulo) return;

    // Verifica se está editando
    if (idEmEdicao !== null) {

        editarLembrete(
            idEmEdicao,
            titulo,
            descricao,
            dataLimite
        );

    } else {

        adicionarLembrete(
            titulo,
            descricao,
            dataLimite
        );
    }

    resetarFormulario();

    renderizarLembretes();

    // Fecha o modal
    btnCancelar.click();
});


// Ao clicar em "Cancelar"
btnCancelar.addEventListener("click", () => {
    resetarFormulario();
});


// Ao fechar o modal
modalLembrete.addEventListener("hidden.bs.modal", () => {
    resetarFormulario();
});


// Renderização inicial
renderizarLembretes();