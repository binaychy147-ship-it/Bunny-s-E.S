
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

    const url = `https://wa.me/9779812771649?text=${encodeURIComponent(text)}`

    window.open(url, "_blank")
  }

  return (
    <section
      id="contact"
      className=" text-slate-900"
    >
      <div className="flex sm:flex-row flex-col
        min-h-screen items-center justify-center p-12 gap-10 bg-white">

        {/* Left Side */}
        <div className="w-full sm:w-1/2">

          <p className="mb-4 text-sm font-semibold
            uppercase tracking-widest text-green-500">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold
            leading-tight md:text-5xl text-blue-600">
            Need a Hand?
            <br />
            Let's Talk.
          </h1>

          <p className="mt-6 max-w-lg
            text-lg leading-8">
            A new space. A small fix. A complete rewire.
            Tell Bunny what you're working on.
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
            <p className="text-sm font-bold
              uppercase tracking-widest">
              Social Handle
            </p>

            <a
              href="https://www.instagram.com/apka___bunny?hvrq=M3RzcWVwbHFzaWU3&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-lg font-bold"
            >
              Instagram ↗
            </a>
            <br />
            
            <a href="https://www.facebook.com/share/1FFer1sobD/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="mt-3 inline-block text-lg font-bold">
              Facebook ↗
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="w-full sm:w-1/2
          rounded-xl bg-purple-50 p-6 md:p-12 shadow-lg">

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
                <option>Electrical Wiring</option>
                <option>Installation</option>
                <option>Electrical Repair/Maintenance</option>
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
                justify-between rounded-md bg-green-800
                px-5 py-4 font-semibold text-white
                hover:bg-slate-800"
            >
              Prepare WhatsApp Message
              <span className="text-lg">↗</span>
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
