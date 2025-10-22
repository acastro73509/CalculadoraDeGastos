/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useReducer } from "react";           // Importamos createContext para crear el contexto y useReducer para manejar el estado global
import AppReducer from "./AppReducer";                              // Importamos el reducer que sirve para actualizar el estado global

// Estado inicial
const initialState = {
    movimientos: [
        // Algunos movimientos de ejemplo, los vamos a comentar para iniciar con una lista vacía
        //{ id: 1, descripcion: "Flores", importe: -20 },
        //{ id: 2, descripcion: "Salario", importe: 300 },
        //{ id: 3, descripcion: "Libro", importe: -10 },
        //{ id: 4, descripcion: "Cámara fotográfica", importe: 150 }
    ]
};

// Creamos el contexto
export const GlobalContext = createContext(initialState);

// Creamos el proveedor del contexto
export const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AppReducer, initialState);

    // Acciones
    // Eliminar movimiento, usamos el dispatch para enviar la acción al reducer
    const deleteMovimiento = (id) => {
        dispatch({ type: "DELETE_MOVIMIENTO", 
            payload: id 
        });
    };

    // Agregar movimiento, usamos el dispatch para enviar la acción al reducer
    const addMovimiento = (movimiento) => {
        dispatch({ type: "ADD_MOVIMIENTO", 
            payload: movimiento 
        });
    };

    return (<GlobalContext.Provider value={{
        movimientos: state.movimientos,
        deleteMovimiento,
        addMovimiento
    }}>
        {children}
    </GlobalContext.Provider>);
};