import React from 'react'

export default function Contact(){
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold">Email</h3>
          <p className="text-white/80">awaisnaushad3@gmail.com</p>
          <a className="btn-accent inline-block mt-4" href="mailto:awaisnaushad3@gmail.com?subject=Buildora%20Inquiry">Email Now</a>
        </div>
        <div className="card">
          <h3 className="font-semibold">Quick Message</h3>
          <p className="text-white/80 text-sm mb-3">This is a demo contact form (static). It will send clients to your email via mailto link for now.</p>
          <form onSubmit={(e)=>{e.preventDefault(); alert('This demo form is configured to open your mail client.'); window.location.href='mailto:awaisnaushad3@gmail.com?subject=Project%20Inquiry' }}>
            <input required className="w-full mb-2 p-2 rounded bg-black/20" placeholder="Name" />
            <input required className="w-full mb-2 p-2 rounded bg-black/20" placeholder="Email" />
            <textarea required className="w-full mb-2 p-2 rounded bg-black/20" placeholder="Message"></textarea>
            <button className="btn-accent">Send</button>
          </form>
        </div>
      </div>
    </section>
  )
}
