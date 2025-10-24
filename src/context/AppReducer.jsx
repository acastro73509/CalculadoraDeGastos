const AppReducer =  (state, action) => {
    switch (action.type) {
        case "GET_MOVIMIENTOS":
            return {
                ...state,                                                                                   // Mantener el estado actual usando el operador spread
                loading: false,
                movimientos: action.payload                                                                 // Actualizar los movimientos con los datos obtenidos del payload
            };
        case "DELETE_MOVIMIENTO":
            return {
                ...state,                                                                                   // Mantener el estado actual usando el operador spread
                loading: false,
                movimientos: state.movimientos.filter(movimiento => movimiento._id !== action.payload)      // Filtrar el movimiento que se va a eliminar, este viene en el payload
            }
        case "ADD_MOVIMIENTO":
            return {
                ...state,                                                                                   // Mantener el estado actual usando el operador spread
                loading: false,
                movimientos: [action.payload, ...state.movimientos]                                         // Agregar el nuevo movimiento al inicio del array     
            }
        case "MOVIMIENTO_ERROR":
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state;
    }
};

export default AppReducer;