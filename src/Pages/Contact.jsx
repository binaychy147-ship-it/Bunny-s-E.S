
import React, { useState } from 'react'

function Contact() {
  const [name, setName] = useState("")
  const [service, setService] = useState("")
  const [location, setLocation] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    const text = `Hello Bunny's Electrical Services!

Name: ${name || "Not provided"}
Service: ${service}
Location: ${location}
Job Details: ${message}`

    const url = `https://wa.me/9779763818420?text=${encodeURIComponent(text)}`

    window.open(url, "_blank")
  }

  return (
    <section
      id="contact"
      className="bg-blue-300 text-slate-900"
    >
      <div className="flex sm:flex-row flex-col
        min-h-screen items-center justify-center p-12 gap-10">

        {/* Left Side */}
        <div className="w-full sm:w-1/2">

          <p className="mb-4 text-sm font-semibold
            uppercase tracking-widest">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold
            leading-tight md:text-5xl">
            Need a Hand?
            <br />
            Let's Talk.
          </h1>

          <p className="mt-6 max-w-lg
            text-lg leading-8">
            A new space. A small fix. A complete rewire.
            Tell Bunny what you're working on.
          </p>

          <p className="mt-4 text-lg">
            आफ्नो कामको विवरण पठाउनुहोस्।
          </p>


          <a
            href="https://wa.me/9779812771649"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block border-b
              border-slate-900 pb-2 font-bold"
          >
            Chat on WhatsApp ↗
          </a>

          <div className="mt-10">
            <p className="text-xs font-bold
              uppercase tracking-widest">
              Social Handle
            </p>

            <a
              href="https://www.instagram.com/apka___bunny?hvrq=M3RzcWVwbHFzaWU3&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-lg"
            >
              Instagram ↗
            </a>
            <br />
            
            <a href="https://www.facebook.com/share/1FFer1sobD/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="mt-3 inline-block text-lg">
              Facebook ↗
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="w-full sm:w-1/2
          rounded-xl bg-white p-6 md:p-10 shadow-lg">

          <h2 className="text-2xl font-bold
            border-b border-gray-200 pb-5">
            ● Start a conversation
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Name */}
            <div>
              <label className="mb-2 block font-semibold">
                Your name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What should I call you?"
                className="w-full border border-gray-300
                  rounded-md p-3 outline-none
                  focus:border-slate-900"
              />
            </div>

            {/* Service */}
            <div>
              <label className="mb-2 block font-semibold">
                I need help with
              </label>

              <select
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-gray-300
                  rounded-md p-3 outline-none
                  focus:border-slate-900"
              >
                <option value="">Select a service</option>
                <option>House Wiring</option>
                <option>Lighting Installation</option>
                <option>Electrical Repair</option>
                <option>Fan Installation</option>
                <option>Maintenance</option>
                <option>Other Electrical Work</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block font-semibold">
                Your area / location *
              </label>

              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Your town or nearby landmark"
                className="w-full border border-gray-300
                  rounded-md p-3 outline-none
                  focus:border-slate-900"
              />
            </div>

            {/* Job Details */}
            <div>
              <label className="mb-2 block font-semibold">
                A little about the job *
              </label>

              <textarea
                required
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what electrical work you need..."
                className="w-full border border-gray-300
                  rounded-md p-3 outline-none
                  focus:border-slate-900"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center
                justify-between rounded-md bg-slate-900
                px-5 py-4 font-semibold text-white
                hover:bg-slate-800"
            >
              Prepare WhatsApp Message
              <span className="text-xl">↗</span>
            </button>

            <p className="text-center text-sm text-gray-500">
              Review your message before sending.
            </p>

          </form>
        </div>

      </div>
    </section>
  )
}

export default Contact
