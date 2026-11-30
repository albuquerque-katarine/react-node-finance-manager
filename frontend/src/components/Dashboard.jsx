function Dashboard({total, totalReceitas, totalDespesas}) {
    return (
        <section className="dashboard">

            <aside className="box-item">
                <h2 className="box-item-blue">Total</h2>
                <strong>R$ {total.toFixed(2)}</strong>
            </aside>

            <aside className="box-item">
                <h2 className="box-item-green">Receitas</h2>
                <strong>R$ {totalReceitas.toFixed(2)}</strong>
            </aside>

            <aside className="box-item">
                <h2 className="box-item-red">Despesas</h2>
                <strong>R$ {totalDespesas.toFixed(2)}</strong>
            </aside>

        </section>
    )
}

export default Dashboard;