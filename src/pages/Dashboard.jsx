import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const user = JSON.parse(localStorage.getItem('buildora_user') || 'null')
  if(!user) return (
    <section className="container py-12">
      <div className="card">You must <Link to="/login" className="text-teal-300">login</Link> to view the dashboard.</div>
    </section>
  )

  return (
    <section className="container py-12">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold">Welcome, {user.name}</h3>
          <p className="text-white/80 text-sm">This dashboard is a starter area — you can add projects, view leads, and manage clients here later.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold">Quick Actions</h3>
          <ul className="text-white/80 text-sm mt-3">
            <li>• Add Project (placeholder)</li>
            <li>• Manage Clients (placeholder)</li>
            <li>• Export Contacts (placeholder)</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 card">
        <h4 className="font-semibold">Add Project (demo)</h4>
        <p className="text-white/80 text-sm">This demo does not save to a backend. It's a placeholder to show where features will go.</p>
      </div>
    </section>
  )
}
