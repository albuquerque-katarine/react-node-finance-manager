const financeService = require("../services/financeService");

// Listar finanças
async function getAll(req, res, next) {
    try {
        const finances = await financeService.findAll();
        res.status(200).json(finances);

    } catch (error) {
        console.error(error);
        next(error);
    }
}

// Listar finanças por ID
async function getById(req, res, next) {
    try {
        const { id } = req.params;
    
        const finance = await financeService.findById(id);
        
        if(!finance) {
            return res.status(400).json({
                mensagem: "Finança não encontrada."
            });
        }
    
        return res.status(200).json(finance);
        
    } catch (error) {
        console.log(error);
        next(error);
    }
}

// Criar finanças
async function create(req, res, next) {
    try {
        const { description, value, category, type } = req.body;

        if(!description || !description.trim()) {
            return res.status(400).json({
                mensagem: "A descrição é obrigatória."
            });
        }

        if(!description.trim().length > 200) {
            return res.status(400).json({
                mensagem: "A descrição deve ter até 200 caracteres."
            });
        }

        if(value < 0) {
            return res.status(400).json({
                mensagem: "O valor tem que ser maior ou igual a zero."
            });
        }

        if(!category || !category.trim()) {
            return res.status(400).json({
                mensagem: "A categoria é obrigatória."
            });
        }

        const validType = ["RECEITA","DESPESA"];

        if(!validType.includes(type)) {
            return res.status(400).json({
                mensagem: "Tipo inválido."
            });
        }

        const finance = await financeService.create(description.trim(), value, category.trim(), type);

        return res.status(201).json(finance);

    } catch (error) {
        console.error(error);
        next(error);
    }
}

// Atualizar finanças
async function update(req, res, next) {
    try {
        
        const { id } = req.params;
        const { description, value, category, type } = req.body;

        if(!description || !description.trim()) {
            return res.status(400).json({
                mensagem: "A descrição é obrigatória."
            });
        }

        if(!description.trim().length > 200) {
            return res.status(400).json({
                mensagem: "A descrição deve ter até 200 caracteres."
            });
        }

        if(value < 0) {
            return res.status(400).json({
                mensagem: "O valor tem que ser maior ou igual a zero."
            });
        }

        if(!category || !category.trim()) {
            return res.status(400).json({
                mensagem: "A categoria é obrigatória."
            });
        }

        const validType = ["RECEITA","DESPESA"];

        if(!validType.includes(type)) {
            return res.status(400).json({
                mensagem: "Tipo inválido."
            });
        }

        const existingFinance = await financeService.findById(id);

        if(!existingFinance) {
            return res.status(404).json({
                mensagem: "Finança não encontrada."
            });
        }

        const finance = await financeService.update(id, description.trim(), value, category.trim(), type);

        return res.status(200).json(finance);

    } catch (error) {
        console.error(error);
        next(error);
    }
}

// Remover finanças
async function remove(req, res, next) {
    try {
        const { id } = req.params;
    
        const deleted = await financeService.remove(id);

        if(!deleted) {
            return res.status(404).json({
                mensagem: "Finança não encontrada."
            });
        }

        return res.status(200).json({
            mensagem: "Finança excluída com sucesso."
        });
        
    } catch (error) {
        console.error(error);
        next(error);
    }
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
}