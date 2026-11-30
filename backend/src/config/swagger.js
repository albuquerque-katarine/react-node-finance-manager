
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "API Gerenciador de Finanças",
            version: "1.0.0",
            description: "Documentação da API de Finanças"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: [
        path.resolve(process.cwd(), "src/routes/financeRoutes.js")
    ]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;