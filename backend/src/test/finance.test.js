const request = require("supertest");

const app = require("../app");

describe("API de finanças", () => {

    test("GET - Listar finanças", async () => {
        const response = await request(app)
            .get("/api/finances");

        expect(response.status).toBe(200);
    });

    test("GET - Buscar tarefas por Id", async () => {
        const created = await request(app)
            .post("/api/finances")
            .send({
                description: "Conta de luz",
                value: 150.00,
                category: "Moradia",
                type: "DESPESA"
            });
        
        const id = created.body.id;

        const response = await request(app)
            .get(`/api/finances/${id}`);

        expect(response.status).toBe(200);
    });

    test("POST - Criar finança", async () => {
        const response = await request(app)
            .post("/api/finances")
            .send({
                description: "Conta Teste Criar",
                value: 150.00,
                category: "Moradia",
                type: "DESPESA"
            });

        expect(response.status).toBe(201);
        expect(response.body.description).toBe("Conta Teste Criar");
    });

    test("PUT - Atualizar finança", async () => {
        const created = await request(app)
            .post("/api/finances")
            .send({
                description: "Conta Antiga",
                value: 150.00,
                category: "Moradia",
                type: "DESPESA"
            });

        const id = await created.body.id;

        const response = await request(app)
            .put(`/api/finances/${id}`)
            .send({
                description: "Conta Nova",
                value: 150.00,
                category: "Moradia",
                type: "DESPESA"
            });
            
        expect(response.status).toBe(200);
    });

    test("DELETE - Excluir finança", async () => {
        const created = await request(app)
            .post("/api/finances")
            .send({
                description: "Excluir finança",
                value: 150.00,
                category: "Moradia",
                type: "DESPESA"
            });

        const id = created.body.id;
        
        const response = await request(app)
            .delete(`/api/finances/${id}`);
        
        expect(response.status).toBe(200);
    });
});