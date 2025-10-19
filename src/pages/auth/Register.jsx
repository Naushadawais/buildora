import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [pass,setPass] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('buildora_users') || '[]')
    if(users.find(u=>u.email===email)){
      alert('User already exists. Please login.')
      return
    }
    users.push({name,email,password:pass})
    localStorage.setItem('buildora_users', JSON.stringify(users))
    localStorage.setItem('buildora_user', JSON.stringify({email,name}))
    navigate('/dashboard')
  }

  return (
    <section className="container py-12">
      <div className="max-w-md mx-auto card">
        <h2 className="text-xl font-bold mb-4">Create a Buildora account</h2>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full p-2 rounded bg-black/20" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/>
          <input className="w-full p-2 rounded bg-black/20" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <input type="password" className="w-full p-2 rounded bg-black/20" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required/>
          <button className="btn-accent w-full">Create account</button>
        </form>
      </div>
    </section>
  )
}
