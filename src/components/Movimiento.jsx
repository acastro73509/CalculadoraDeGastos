import React, {useContext} from 'react'
import { GlobalContext } from '../context/GlobalState'

const Movimiento = ({ movimiento }) => {

  const { deleteMovimiento } = useContext(GlobalContext);


  return (
    <li className={movimiento.importe < 0 ? "minus" : "plus"}>
      {movimiento.descripcion} <span>{movimiento.importe < 0 ? "-" : "+"}${Math.abs(movimiento.importe).toFixed(2)}</span>
      <button className="delete-btn" onClick={()=>deleteMovimiento(movimiento._id)}>x</button>
    </li>
  )
}

export default Movimiento