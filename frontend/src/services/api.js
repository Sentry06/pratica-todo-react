const API_URL = "http://localhost:3000/api/tasks";

export async function listarTarefas() {

    const resposta = await fetch(API_URL);

    return await resposta.json();

}

export async function adicionarTarefa(title) {

    const resposta = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title
        })

    });

    return await resposta.json();

}

export async function atualizarTarefa(id, dados) {

    const resposta = await fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(dados)

    });

    return await resposta.json();

}

export async function excluirTarefa(id) {

    await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

}