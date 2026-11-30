import { useTransaction } from "../context/TransactionContext";

function ItemFinance({ filteredFinances, onDelete }) {

    const {
        setEditId,
        setDescription,
        setValue,
        setCategory,
        setType
    } = useTransaction();

    function handleEdit(finance) {
        setEditId(finance.id);
        setDescription(finance.description);
        setValue(finance.value);
        setCategory(finance.category);
        setType(finance.type);
    }

    return (
        <section className="list-finances">
            {filteredFinances.map(finance => (
                <article className="item-finance" key={finance.id}>


                    <div className="item-info">

                        <h3>{finance.description}</h3>

                        <p>Valor: R$ {Number(finance.value).toFixed(2)}</p>

                        <p>Categoria: {finance.category}</p>

                        <p>Tipo: {finance.type}</p>

                    </div>

                    <div className="item-actions">
                        
                        <button onClick={() => handleEdit(finance)}>
                            Editar
                        </button>

                        <button onClick={() => onDelete(finance.id)} className="btn-delete">
                            Excluir
                        </button>

                    </div>

                </article>
            ))}
        </section>
    );
}

export default ItemFinance;