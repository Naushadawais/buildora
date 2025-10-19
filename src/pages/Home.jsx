import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="container py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Buildora — Modern Civil Engineering Services Online</h1>
          <p className="text-white/80 mb-6">Get structural design, estimations, planning and supervision from experienced civil engineers — delivered online.</p>
          <div className="flex gap-3">
            <a href="mailto:awaisnaushad3@gmail.com?subject=Request%20a%20Quote" className="btn-accent">Request a Quote</a>
            <Link to="/services" className="px-4 py-2 rounded bg-white/5">Our Services</Link>
          </div>
        </div>
        <div className="card">
          <div className="h-64 flex items-center justify-center text-white/60">
            <!-- Placeholder for miniature building visuals -->
            <div>
              <svg width="220" height="140" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="30" width="40" height="90" fill="#0b1220" stroke="#6ee7b7" stroke-width="2"/>
                <rect x="60" y="10" width="50" height="110" fill="#0b1220" stroke="#6ee7b7" stroke-width="2"/>
                <rect x="120" y="45" width="80" height="75" fill="#0b1220" stroke="#6ee7b7" stroke-width="2"/>
                Sorry, your browser does not support inline SVG.
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-2">Structural Design</h3>
          <p className="text-white/80 text-sm">Optimized, code-compliant structural drawings for buildings and infrastructure.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Estimations & BOQ</h3>
          <p className="text-white/80 text-sm">Accurate quantity take-offs and cost estimations for projects of all sizes.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Site Supervision</h3>
          <p className="text-white/80 text-sm">Experienced oversight to ensure quality and adherence to design.</p>
        </div>
      </div>
    </section>
  )
}
