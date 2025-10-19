import React from 'react'

export default function About(){
  return (
    <section className="container py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="card">
          <h2 className="text-2xl font-bold mb-3">About Shaik Naushad Awaiz</h2>
          <p className="text-white/80">I'm Shaik Naushad Awaiz, a civil engineer passionate about creating modern, efficient, and sustainable structures. I provide design, estimation, and supervision services online through Buildora.</p>
          <ul className="mt-4 text-sm text-white/70">
            <li>• Structural Design</li>
            <li>• Quantity Estimation</li>
            <li>• Site Supervision</li>
          </ul>
        </div>
        <div className="card">
          <div className="h-48 bg-white/5 rounded flex items-center justify-center text-white/60">[Photo Placeholder]</div>
        </div>
      </div>
    </section>
  )
}
