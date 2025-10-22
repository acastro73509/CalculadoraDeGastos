import React, {useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

const Balance = () => {
  
  const { movimientos } = useContext(GlobalContext);
  
  // Creamos un array con solo los importes de los movimientos
  const importes = movimientos.map(movimiento => movimiento.importe);                             
  console.log(importes);
  
  // Calculamos el saldo total sumando todos los importes de los movimientos, eso se hace con el método reduce de los arrays
  const total = importes.reduce((acumulador, importe) => acumulador + importe, 0).toFixed(2);     

  return (
    <>
      <h4>Tu Saldo</h4>
      <h1>${total}</h1>
    </>
  )
}

export default Balance