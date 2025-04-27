import { Routes, Route } from "react-router-dom"
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Interview from './pages/Interview'

function App() {

  return (
    <div className="bg-zinc-50 text-slate-950 dark:text-slate-50 dark:bg-zinc-900 min-h-screen">
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/interview" element={<Interview />} />
      </Routes>
    </div>
  )
}

export default App
