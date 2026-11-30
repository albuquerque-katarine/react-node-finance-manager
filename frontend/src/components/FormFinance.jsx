import { useTransaction } from "../context/TransactionContext";

function FormFinance({ onSave, editId, onCancel }) {

    const {
        description,
        setDescription,
        value,
        setValue,
        category,
        setCategory,
        type,
        setType
    } = useTransaction();

    return (
        <form className="form-finance" onSubmit={onSave}>

            <h2>{editId ? "Editar finança" : "Nova finança"}</h2>

            <input
                type="text"
                placeholder="Descreva a finança"
                value={description}
                onChange={event => setDescription(event.target.value)}
                required
            />
            
            <input
                type="number"
                step="0.01"
                placeholder="Informe o valor"
                value={value}
                onChange={event => setValue(event.target.value)}
                required
            />

            <select
                value={category}
                onChange={event => setCategory(event.target.value)}
                required
            >
                <option value="">Selecione a categoria...</option>
                <option value="Moradia">Moradia</option>
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Saúde">Saúde</option>
                <option value="Outros">Outros</option>
            </select>

            <select
                value={type}
                onChange={event => setType(event.target.value)}
                required
            >
                <option value="">Selecione o tipo...</option>
                <option value="RECEITA">Receita</option>
                <option value="DESPESA">Despesa</option>
            </select>

            <button type="submit">
                {editId ? "Atualizar" : "Salvar"}
            </button>
            &nbsp;
            {editId && (
                <button type="button" onClick={onCancel}>
                    Cancelar
                </button>
            )}

        </form>
    );
}

export default FormFinance;