const express = require("express");

const router = express.Router();

const financeController = require("../controllers/financeController");

// Listar finanças
/**
 * @swagger
 * /api/finances:
 *   get:
 *     summary: Lista todas as finanças
 *     tags: [Finanças]
 *     responses:
 *       200:
 *         description: Lista de finanças
 */
router.get("/", financeController.getAll);

// Listar finanças por ID
/**
 * @swagger
 * /api/finances/{id}:
 *   get:
 *     summary: Busca uma finança por ID
 *     tags: [Finanças]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Finança encontrada
 *       404:
 *         description: Finança não encontrada
 */
router.get("/:id", financeController.getById);

// Criar finança
/**
 * @swagger
 * /api/finances:
 *   post:
 *     summary: Cria uma finança
 *     tags: [Finanças]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *             properties:
 *               description:
 *                 type: string
 *                 example: Conta de Luz
 *               value:
 *                 type: number
 *                 example: 200.99
 *               category:
 *                 type: String
 *                 example: Moradia
 *               type:
 *                 type: string
 *                 example: DESPESA    
 *     responses:
 *       201:
 *         description: Finança cadastrada
 *       400:
 *         description: Dados inválidos
 */
router.post("/", financeController.create);

// Atualizar finança
/**
 * @swagger
 * /api/finances/{id}:
 *   put:
 *     summary: Atualiza uma finança
 *     tags: [Finanças]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *             properties:
 *               description:
 *                 type: string
 *                 example: Conta de Luz
 *               value:
 *                 type: number
 *                 example: 200.99
 *               category:
 *                 type: String
 *                 example: Moradia
 *               type:
 *                 type: string
 *                 example: DESPESA
 *     responses:
 *       200:
 *         description: Finança atualizada
 *       404:
 *         description: Finança não encontrada
 */
router.put("/:id", financeController.update);

// Remover finança
/**
 * @swagger
 * /api/finances/{id}:
 *   delete:
 *     summary: Remove uma finança
 *     tags: [Finanças]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Finança excluída
 *       404:
 *         description: Finança não encontrada
 */
router.delete("/:id", financeController.remove);

module.exports = router;