import React, {useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

const Balance = () => {
  
  const { movimientos } = useContext(GlobalContext);
  
  // Creamos un array con solo los importes de los movimientos
  const importes = movimientos.map(movimiento => movimiento.importe);                             
  console.log(importes);
  
  // Calculamos el saldo total sumando todos los importes de los movimientos, eso se hace con el método reduce de los arrays
  const total = importes.reduce((acc, item) => (acc += item, 0), 0).toFixed(2);

  // Contenido que aparecerá en el componente Balance del la página principal
  return (                                                // Retornamos el saldo total formateado con dos decimales
    <>
      <h4>Tu Saldo</h4>
      <h1>${total}</h1>
    </>
  )
}

export default Balance