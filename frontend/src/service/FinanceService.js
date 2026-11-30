const API_URL = "http://localhost:3000/api/finances";

// Listar finanças
export async function getFinances() {
    const response = await fetch(API_URL);

    if(!response.ok) {
        throw new Error("Erro ao buscar finanças.");
    }

    return response.json();
} 

// Criar finanças
export async function createFinance(finance) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finance)
    });

    if(!response.ok) {
        throw new Error("Erro ao cadastrar finança.");
    }

    return response.json();
}

// Atualizar finanças
export async function updateFinance(id, finance) {
    const response = await fetch(`${API_URL}/${id}`,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(finance)
    });

    if(!response.ok) {
        throw new Error("Erro ao atualizar finança.");
    }

    return response.json();
}

// Remover finanças
export async function deleteFinance(id) {
    const response = await fetch(`${API_URL}/${id}`,{
        method: "DELETE"
    });

    if(!response.ok) {
        throw new Error("Erro ao excluir finança.");
    }

    return response.json();
}
