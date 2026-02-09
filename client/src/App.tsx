import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        {/* Другие секции... */}
      </main>
    </div>
  )
}

export default App