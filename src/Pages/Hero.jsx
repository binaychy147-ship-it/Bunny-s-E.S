import React from 'react'

function Hero() {
  return (
    <div className="flex sm:flex-row flex-col-reverse min-h-screen items-center justify-center p-12 ">
      {/* left side */}
      <div>
        <p className="mb-4 text-sm font-semibold
        uppercase tracking-widest text-green-500">
        Your Trusted Electrical Partner
      </p>
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">Your Space, Our Connection <br/>POWERING YOUR HOME, SAFELY</h1>
        
         <p className="mt-6 max-w-lg
        text-lg leading-8 text-gray-800">
        Reliable electrical solutions for your
        home and business. From expert wiring
        to modern lighting, we deliver safe,
        quality workmanship you can trust.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="Contact"
          className="rounded-lg bg-yellow-300
          px-6 py-3 font-semibold text-slate-950
          hover:bg-yellow-400"
        >
          Get in Touch
        </a>

        <a
          href="tel:+977-9763818420"
          className="rounded-lg border border-slate-500
          px-6 py-3 font-semibold hover:bg-slate-800"
        >
          Call Now
        </a>
      </div>

      </div>

      {/* right side */}
      <div>
        <img src="profile.png" alt="profile" className="h-105 w-115 rounded-full object-cover" />


      </div>
    </div>
  )
}

export default Hero
