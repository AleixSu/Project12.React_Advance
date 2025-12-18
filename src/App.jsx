import { Outlet } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'

function App() {
  return (
    <div className='App'>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer>© 2025 | Created by L31x5U</footer>
    </div>
  )
}

export default App
