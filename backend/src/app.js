const express = require("express");
const cors= require("cors");

const errorHandler = require("./middlewares/errorHandler");
const financeRoutes = require("./routes/financeRoutes");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

app.use(cors());
app.use(express.json());

// Documentação Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da aplicação
app.use("/api/finances",financeRoutes);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API Gerenciador de finanças funcionando!"
    });
})

// Tratamento de erros
app.use(errorHandler);

module.exports = app;