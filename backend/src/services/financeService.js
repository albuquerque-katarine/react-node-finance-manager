const db = require("../config/database");

// Listar finanças
async function findAll() {
    const [rows] = await db.query("SELECT * FROM finances ORDER BY created_at DESC");
    return rows;
}

// Listar finanças por ID
async function findById(id) {
    const [rows] = await db.query("SELECT * FROM finances WHERE id = ?", [id]);
    return rows[0];
}

// Criar finanças
async function create(description,value,category,type) {
    const [result] = await db.query("INSERT INTO finances (description,value,category,type) VALUES (?,?,?,?)",
        [description,value,category,type]
    );
    return findById(result.insertId);
}

// Atualizar finanças
async function update(id, description,value,category,type) {
    await db.query("UPDATE finances SET description = ?,value = ?,category = ?,type = ? WHERE id = ?", 
        [description,value,category,type,id]);
    return findById(id);
}

// Remover finanças
async function remove(id) {
    const [result] = await db.query("DELETE FROM finances WHERE id = ?", [id]);
    return findById(result.affectedRows > 0);
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
}