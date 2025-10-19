import React from 'react'

export default function Services(){
  const items = [
    {title:'Structural Design', desc:'Residential, commercial, and industrial design.'},
    {title:'Estimations & BOQ', desc:'Detailed quantity takeoffs and cost estimates.'},
    {title:'Planning & Scheduling', desc:'Practical project timelines and resource plans.'},
    {title:'Site Supervision', desc:'On-site oversight and quality checks.'},
  ]
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-bold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((it, idx)=>(
          <div key={idx} className="card">
            <h3 className="font-semibold">{it.title}</h3>
            <p className="text-white/80 text-sm mt-2">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
