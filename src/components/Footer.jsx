import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t border-white/5 py-6 mt-8">
      <div className="container text-center text-white/70 text-sm">
        © {new Date().getFullYear()} Buildora • Designed by Shaik Naushad Awaiz • Contact: awaisnaushad3@gmail.com
      </div>
    </footer>
  )
}
