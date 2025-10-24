/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useReducer, useEffect } from "react";        // Importamos createContext para crear el contexto, useReducer para manejar el estado global y useEffect para efectos secundarios, como cuando se monta el componente
import AppReducer from "./AppReducer";                                      // Importamos el reducer que sirve para actualizar el estado global

// Estado inicial
const initialState = {
    movimientos: [
        // Algunos movimientos de ejemplo, los vamos a comentar para iniciar con una lista vacía
        //{ id: 1, descripcion: "Flores", importe: -20 },
        //{ id: 2, descripcion: "Salario", importe: 300 },
        //{ id: 3, descripcion: "Libro", importe: -10 },
        //{ id: 4, descripcion: "Cámara fotográfica", importe: 150 }
    ],
    loading: true,
    error: null
};

// URL de la API (si se usara una API real)
const API_URL = "https://calculadora-back-zgwx.onrender.com/api/movimientos";


// Creamos el contexto
export const GlobalContext = createContext(initialState);

// Creamos el proveedor del contexto
export const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AppReducer, initialState);

    // useEffect para cargar los movimientos desde la API al montar el componente
    useEffect(() => {
        const fetchMovimientos = async () => {
            getMovimientos();
        };

        fetchMovimientos();
    }, []);

    // Acciones

    // Función para obtener los movimientos de la base de datos y que sea asíncrona, usamos el dispatch para enviar la acción al reducer
    const getMovimientos = async () => {
        try {
            const response = await fetch(`${API_URL}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const data = await response.json();

            dispatch({ 
                type: "GET_MOVIMIENTOS", 
                payload: data 
            });

        } catch (error) {
            dispatch({ 
                type: "MOVIMIENTO_ERROR", 
                payload: error.message 
            });
        }
    };

    // Función para eliminar un movimiento de la base de datos y que sea asíncrona, usamos el dispatch para enviar la acción al reducer
    const deleteMovimiento = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }   
            });

            dispatch({ 
                type: "DELETE_MOVIMIENTO", 
                payload: id 
            });

        } catch (error) {
            dispatch({ 
                type: "MOVIMIENTO_ERROR", 
                payload: error.message 
            });
        }
    };

    // Función para agregar un movimiento de la base de datos y que sea asíncrona, usamos el dispatch para enviar la acción al reducer
    const addMovimiento = async (movimiento) => {
        try {
            const response = await fetch(`${API_URL}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(movimiento)
            });
            const data = await response.json();

            dispatch({ 
                type: "ADD_MOVIMIENTO", 
                payload: data 
            });

        } catch (error) {
            dispatch({
                type: "MOVIMIENTO_ERROR",
                payload: error.message
            });
        }
    };

    return (<GlobalContext.Provider value={{
        movimientos: state.movimientos,
        loading: state.loading,
        error: state.error,
        getMovimientos,
        deleteMovimiento,
        addMovimiento
    }}>
        {children}
    </GlobalContext.Provider>);
};