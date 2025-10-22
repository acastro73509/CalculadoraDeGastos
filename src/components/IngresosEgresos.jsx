import React, {useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

const IngresosEgresos = () => {
  const { movimientos } = useContext(GlobalContext);

  // Filtramos los ingresos y egresos
  const ingresos = movimientos.filter(movimiento => movimiento.importe > 0);
  const egresos = movimientos.filter(movimiento => movimiento.importe < 0);

  // Calculamos el total de ingresos y egresos
  const totalIngresos = ingresos.reduce((acc, movimiento) => acc + movimiento.importe, 0).toFixed(2);
  const totalEgresos = egresos.reduce((acc, movimiento) => acc + movimiento.importe, 0).toFixed(2);

  return (
    <div className="inc-exp-container">
      <div>
        <h4>Ingresos</h4>
        <p className="money plus">{totalIngresos < 0 ? "-" : "+"}${Math.abs(totalIngresos).toFixed(2)}</p>
      </div>
      <div>
        <h4>Egresos</h4>
        <p className="money minus">{totalEgresos < 0 ? "-" : "+"}${Math.abs(totalEgresos).toFixed(2)}</p>
      </div>
    </div>
  )
}

export default IngresosEgresos