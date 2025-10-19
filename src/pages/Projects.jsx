import React from 'react'

export default function Projects(){
  const projects = new Array(6).fill(0).map((_,i)=>({
    id:i, title:`Project ${i+1}`, desc:'Sample building / infrastructure project'
  }))
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map(p=>(
          <div key={p.id} className="card">
            <div className="h-36 bg-white/5 rounded mb-3 flex items-center justify-center text-white/60">{p.title}</div>
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-sm text-white/70">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
