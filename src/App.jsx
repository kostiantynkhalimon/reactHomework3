import ControlledForm from './components/ControlledForm'
import UncontrolledForm from './components/UncontrolledForm'
import DataFetcher from './components/DataFetcher'

const App = () => {
  return (
    <main className="app-container">
      <header className="page-header">
        <h1>Controlled, Uncontrolled та запит до сервера</h1>
        <p>
          Демонстрація контрольованої форми (<code>useState</code>), неконтрольованої форми (
          <code>useRef</code>) та асинхронного завантаження даних через <code>useEffect</code>.
        </p>
      </header>

      <div className="forms-grid">
        <ControlledForm />
        <UncontrolledForm />
      </div>

      <DataFetcher />
    </main>
  )
}

export default App
