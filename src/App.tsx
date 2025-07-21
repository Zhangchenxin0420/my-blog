import { Routes, Route } from "react-router-dom"
import { useEffect } from 'react';
import './App.css'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Interview from './pages/Interview'

function App() {
  return (
    <div className="bg-zinc-50 text-slate-950 dark:text-slate-50 dark:bg-zinc-900 min-h-screen">
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/interview" element={<Interview />} />
      </Routes>
      <BottomNav/>
    </div>
  )
}

export default App
