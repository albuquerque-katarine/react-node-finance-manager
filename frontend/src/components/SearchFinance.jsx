function SearchFinance({search, filter, onChangeSearch, onChangeFilter}) {
    return (
        <section className="search-finances">

            <h2>Minhas Finanças</h2>

            <input
                type="search"
                placeholder="Buscar finanças"
                value={search}
                onChange={onChangeSearch}
            />

            <select
                value={filter}
                onChange={onChangeFilter}
            >
                <option value="TODAS">Todas</option>
                <option value="Moradia">Moradia</option>
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Saúde">Saúde</option>
                <option value="Outros">Outros</option>
            </select>

        </section>
    )
}

export default SearchFinance;