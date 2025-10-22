import './App.css'
import Header from './components/Header'
import Balance from './components/Balance'
import IngresosEgresos from './components/IngresosEgresos'
import MovimientosLista from './components/MovimientosLista'
import CapturarForm from './components/CapturarForm'
import { GlobalProvider } from './context/GlobalState'
  
function App() {

  return (
    <GlobalProvider>
      <div>
        <Header />
        <div className="container">
          <Balance />
          <IngresosEgresos />
          <MovimientosLista />
          <CapturarForm />
        </div>
      </div>
    </GlobalProvider>
  )
}

export default App