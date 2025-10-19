import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('buildora_users') || '[]')
    const found = users.find(u=>u.email===email && u.password===pass)
    if(found){
      localStorage.setItem('buildora_user', JSON.stringify({email:found.email, name:found.name}))
      navigate('/dashboard')
    } else {
      alert('Invalid credentials. Try registering first.')
    }
  }

  return (
    <section className="container py-12">
      <div className="max-w-md mx-auto card">
        <h2 className="text-xl font-bold mb-4">Welcome back to Buildora</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-2 rounded bg-black/20" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <input type="password" className="w-full p-2 rounded bg-black/20" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required/>
          <button className="btn-accent w-full">Login</button>
        </form>
        <p className="text-sm text-white/70 mt-3">No account? <Link to="/register" className="text-teal-300">Create one</Link></p>
      </div>
    </section>
  )
}
