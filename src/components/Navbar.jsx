import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const user = localStorage.getItem('buildora_user')
  const logout = () => {
    localStorage.removeItem('buildora_user')
    navigate('/')
  }
  return (
    <header className="bg-[rgba(0,0,0,0.25)] border-b border-white/5">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-300 to-green-300 rounded-lg flex items-center justify-center text-[#042024] font-bold">B</div>
          <Link to="/" className="text-xl font-semibold">Buildora</Link>
        </div>
        <nav className="space-x-4">
          <Link to="/services" className="text-sm text-white/80">Services</Link>
          <Link to="/projects" className="text-sm text-white/80">Projects</Link>
          <Link to="/about" className="text-sm text-white/80">About</Link>
          <Link to="/contact" className="text-sm text-white/80">Contact</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="ml-2 text-sm btn-accent">Dashboard</Link>
              <button onClick={logout} className="ml-2 text-sm px-3 py-1 rounded bg-white/5">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="ml-2 text-sm">Login</Link>
              <Link to="/register" className="ml-2 text-sm btn-accent">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
