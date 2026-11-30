
import { createContext, useContext, useEffect, useState } from "react";

import {
    getFinances,
    createFinance,
    updateFinance,
    deleteFinance,
} from "../service/FinanceService";

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {

    const [finances, setFinances] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function loadFinances() {
        try {
            setLoading(true);
            setError("");

            const data = await getFinances();

            //console.log("Dados recebidos:", data);

            setFinances(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadFinances();
    }, []);

    async function addFinance(finance) {
        const newFinance = await createFinance(finance);

        setFinances(current => [newFinance, ...current]);
    }

    async function editFinance(id, finance) {
        const updatedFinance = await updateFinance(id, finance);

        setFinances(current =>
            current.map(item =>
                item.id === id ? updatedFinance : item
            )
        );
    }

    async function removeFinance(id) {
        await deleteFinance(id);

        setFinances(current =>
            current.filter(item => item.id !== id)
        );
    }

    return (
        <FinanceContext.Provider value={{
            finances,
            loading,
            error,
            loadFinances,
            addFinance,
            editFinance,
            removeFinance            
        }}>
            {children}
        </FinanceContext.Provider>
    );
}

export function useFinances() {
    return useContext(FinanceContext);
}
