import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

const IngresosEgresos = () => {
  const { movimientos } = useContext(GlobalContext);

  const importes = movimientos.map(movimiento => movimiento.importe);                   // Creamos un array con solo los importes de los movimientos 

  // Obtenemos el total de ingresos y egresos por separado, filtrando los importes
  const ingresos = importes
    .filter(importe => importe > 0)                                                     // Ingresos son los movimientos con importe positivo
    .reduce((acc, item) => (acc += item), 0).toFixed(2);                                // Sumamos los importes positivos, dejamos dos decimales

  const egresos = importes
    .filter(importe => importe < 0)                                                     // Egresos son los movimientos con importe negativo
    .reduce((acc, item) => (acc += item), 0).toFixed(2);                                // Sumamos los importes negativos, dejamos dos decimales

  // Contenido que aparecerá en el componente IngresosEgresos de la página principal
  return (
    <div className="inc-exp-container">
      <div>
        <h4>Ingresos</h4>
        <p className="money plus">+${ingresos}</p>
      </div>
      <div>
        <h4>Egresos</h4>
        <p className="money minus">-${Math.abs(egresos)}</p>
      </div>
    </div>
  )
}

export default IngresosEgresos