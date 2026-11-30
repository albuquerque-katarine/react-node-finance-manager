
import { createContext, useContext, useState } from "react";

const TransactionContext = createContext(null);

export function TransactionProvider({ children }) {

    const [description, setDescription] = useState("");
    const [value, setValue] = useState("");
    const [category, setCategory] = useState("");
    const [type, setType] = useState("");

    const [editId, setEditId] = useState(null);
    
    return (
        <TransactionContext.Provider value={{            
            editId,
            description,
            value,
            category,
            type,
            setEditId,
            setDescription,
            setValue,
            setCategory,
            setType
        }}>
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransaction() {
    return useContext(TransactionContext);
}
