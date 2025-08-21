// Lista de tarefas
let tarefas = [];

// Função anônima para adicionar tarefas
const adicionarTarefa = function(tarefa) {
    tarefas.push({ nome: tarefa, concluida: false });
    console.log(`Tarefa adicionada: ${tarefa}`);
};

// Arrow function para listar tarefas
const listarTarefas = () => {
    console.log("Lista de tarefas:");
    tarefas.forEach((tarefa, idx) => {
        console.log(`${idx}: ${tarefa.nome} - ${tarefa.concluida ? "Concluída" : "Pendente"}`);
    });
};

// Função que recebe um callback para operar na lista de tarefas
function operarTarefa(callback) {
    callback(tarefas);
}

// Funções de callback
const removerTarefa = (lista) => {
    const idx = parseInt(prompt("Digite o índice da tarefa para remover:"));
    if (lista[idx]) {
        console.log(`Removendo: ${lista[idx].nome}`);
        lista.splice(idx, 1);
    } else {
        console.log("Índice inválido.");
    }
};

const atualizarTarefa = (lista) => {
    const idx = parseInt(prompt("Digite o índice da tarefa para atualizar:"));
    if (lista[idx]) {
        const novoNome = prompt("Digite o novo nome da tarefa:");
        lista[idx].nome = novoNome;
        console.log(`Tarefa atualizada para: ${novoNome}`);
    } else {
        console.log("Índice inválido.");
    }
};

const concluirTarefa = (lista) => {
    const idx = parseInt(prompt("Digite o índice da tarefa para concluir:"));
    if (lista[idx]) {
        lista[idx].concluida = true;
        console.log(`Tarefa concluída: ${lista[idx].nome}`);
    } else {
        console.log("Índice inválido.");
    }
};

// Loop de interação com o usuário
let opcao;
do {
    opcao = prompt(
        "Escolha uma opção:\n1 - Adicionar tarefa\n2 - Listar tarefas\n3 - Remover tarefa\n4 - Atualizar tarefa\n5 - Concluir tarefa\n0 - Sair"
    );
    switch (opcao) {
        case "1":
            const tarefa = prompt("Digite o nome da tarefa:");
            adicionarTarefa(tarefa);
            break;
        case "2":
            listarTarefas();
            break;
        case "3":
            operarTarefa(removerTarefa);
            break;
        case "4":
            operarTarefa(atualizarTarefa);
            break;
        case "5":
            operarTarefa(concluirTarefa);
            break;
        case "0":
            console.log("Saindo...");
            break;
        default:
            console.log("Opção inválida.");
    }
} while (opcao !== "0");