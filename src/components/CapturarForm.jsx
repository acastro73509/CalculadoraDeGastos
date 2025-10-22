import React, { useState, useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

const CapturarForm = () => {
  const [descripcion, setDescripcion] = useState('')
  const [importe, setImporte] = useState(0)

  const { addMovimiento } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();                                       // Evita el comportamiento por defecto del formulario

    const nuevoMovimiento = {                                 // Crea un nuevo objeto movimiento    
      id: Math.floor(Math.random() * 100000000),              // Genera un ID aleatorio para el nuevo movimiento
      descripcion,                                            // Asigna la descripción del estado local al campo descripción
      importe: Number(importe)                                // Asigna el importe del estado local al campo importe
    };

    addMovimiento(nuevoMovimiento);                           // Llama a la función addMovimiento del contexto para agregar el nuevo movimiento  
    setDescripcion('');                                       // Resetea el campo de descripción    
    setImporte(0);                                            // Resetea el campo de importe
  };

  return (
    <>
      <h3>Agregar nuevo movimiento</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="descripcion">Descripción</label>
          <input type="text" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Teclea la descripción..." />
        </div>
        <div className="form-control">
          <label htmlFor="importe">Importe <br />(negativo-egreso, positivo-ingreso)</label>
          <input type="number" value={importe} onChange={(e) => setImporte(e.target.value)} placeholder="Teclea el importe..." />
        </div>
        <button className="btn">Agregar movimiento</button>
      </form>
    </>
  )
}

export default CapturarForm