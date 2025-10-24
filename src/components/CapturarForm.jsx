import React, { useState, useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'

const CapturarForm = () => {
  const [descripcion, setDescripcion] = useState('')
  const [importe, setImporte] = useState(0)

  const { addMovimiento } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();                                       // Evita el comportamiento por defecto del formulario

    const nuevoMovimiento = {                                 // Crea un nuevo objeto movimiento    
      descripcion,                                            // Asigna la descripción del estado local al campo descripción
      importe: Number(importe)                                // Asigna el importe del estado local al campo importe en formato numérico
    };

    addMovimiento(nuevoMovimiento);                           // Llama a la función addMovimiento del contexto para agregar el nuevo movimiento  
    setDescripcion('');                                       // Resetea el campo de descripción    
    setImporte(0);                                            // Resetea el campo de importe
  };

  // Contenido que aparecerá en el componente CapturarForm de la página principal
  return (
    <>
      <h3>Agregar un movimiento nuevo</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="descripcion">Descripción</label>
          <input type="text" id="descripcion" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Teclea la descripción..." />
        </div>
        <div className="form-control">
          <label htmlFor="importe">Importe <br />(negativo-egresos, positivo-ingresos)</label>
          <input type="number" id="importe" value={importe} onChange={(e) => setImporte(e.target.value)} placeholder="Teclea el importe..." />
        </div>
        <button className="btn">Agregar movimiento</button>
      </form>
    </>
  )
}

export default CapturarForm