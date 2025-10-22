const AppReducer =  (state, action) => {
    switch (action.type) {
        case "DELETE_MOVIMIENTO":
            return {
                ...state,                                                                                   // Mantener el estado actual usando el operador spread
                movimientos: state.movimientos.filter(movimiento => movimiento.id !== action.payload)       // Filtrar el movimiento que se va a eliminar, este viene en el payload
            }
        case "ADD_MOVIMIENTO":
            return {
                ...state,                                                                                   // Mantener el estado actual usando el operador spread
                movimientos: [action.payload, ...state.movimientos]                                         // Agregar el nuevo movimiento al inicio del array     
            }
        default:
            return state;
    }
};

export default AppReducer;