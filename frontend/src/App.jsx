import { useState } from "react";
import "./App.css";

import { useFinances } from "./context/FinanceContext";
import { useTransaction } from "./context/TransactionContext";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import FormFinance from "./components/FormFinance";
import SearchFinance from "./components/SearchFinance";
import ItemFinance from "./components/ItemFinance";
import ErrorFinance from "./components/ErrorFinance";

function App() {

    const {
        finances,
        loading,
        error,
        loadFinances,
        addFinance,
        editFinance,
        removeFinance        
    } = useFinances();

    const {
        editId,
        setEditId,
        description,
        setDescription,
        value,
        setValue,
        category,
        setCategory,
        type,
        setType
    } = useTransaction();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("TODAS");

    // Dashboard

    const receitas = finances.filter(
        finance => finance.type === "RECEITA"
    );

    const despesas = finances.filter(
        finance => finance.type === "DESPESA"
    );

    const totalReceitas = receitas.reduce(
        (prev, curr) => prev + Number(curr.value), 0
    );

    const totalDespesas = despesas.reduce(
        (prev, curr) => prev + Number(curr.value), 0
    );

    const total = totalReceitas - totalDespesas;

    // Formulário

    async function handleSave(event) {
        event.preventDefault();

        const finance = {
            description,
            value: Number(value),
            category,
            type
        };

        try {
            if (editId !== null) {
                await editFinance(editId, finance);
                setEditId(null);
            } else {
                await addFinance(finance);
            }

            handleCancel();

        } catch (error) {
            alert(error.message);
        }
    }

    function handleCancel() {
        setEditId(null);
        setDescription("");
        setValue("");
        setCategory("");
        setType("");
    }

    async function handleDelete(id) {
        if (window.confirm("Deseja excluir essa finança?")) {
            try {
                await removeFinance(id);
            } catch (error) {
                alert(error.message);
            }
        }
    }

    // Pesquisa e filtro

    const filteredFinances = finances.filter(finance =>
        finance.description.toLowerCase().includes(search.toLowerCase()) &&
        (filter === "TODAS" || finance.category === filter)
    );

    return (
        <>
            <Header />

            <main className="main">
                <div className="container main-container">

                    <Dashboard
                        total={total}
                        totalReceitas={totalReceitas}
                        totalDespesas={totalDespesas}
                    />

                    <FormFinance
                        onSave={handleSave}
                        editId={editId}
                        onCancel={handleCancel}
                    />

                    <SearchFinance
                        search={search}
                        filter={filter}
                        onChangeSearch={event => setSearch(event.target.value)}
                        onChangeFilter={event => setFilter(event.target.value)}
                    />

                    <section className="list-finances">

                        {loading ? (
                            <p>Carregando finanças...</p>
                        ) : error ? (
                            <ErrorFinance
                                error={error}
                                loadFinances={loadFinances}
                            />
                        ) : filteredFinances.length === 0 ? (
                            <p>Nenhuma finança encontrada.</p>
                        ) : (
                            <ItemFinance
                                filteredFinances={filteredFinances}
                                onDelete={handleDelete}
                            />
                        )}

                    </section>

                </div>
            </main>
        </>
    );
}

export default App;