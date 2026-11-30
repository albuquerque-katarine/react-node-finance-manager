function errorHandler(error, req, res, next) {

    console.error("Error:", error.message);

    res.status(500).json({
        mensagem: "Erro interno do servidor."
    });
}

module.exports = errorHandler;