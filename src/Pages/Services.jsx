
import React from 'react'

function Services() {
  const services = [
    {
      icon: "⚡",
      title: "Electrical Wiring",
      description:
        "Safe and reliable electrical wiring for new homes, renovations, and commercial spaces.",
      items: [
        "House Wiring",
        "Roof Slab Conduit Installation",
        "False Ceiling Wiring",
      ]
    },
    {
      icon: "💡",
      title: "Electrical Installation",
      description:
        "Professional installation of electrical equipment and appliances for homes and businesses.",
      items: [
        "Light Installation",
        "Ceiling Fan Installation",
        "Inverter Installation",
      ]
    },
    {
      icon: "✨",
      title: "Decorative Lighting",
      description:
        "Modern lighting solutions to make your home and business spaces look beautiful.",
      items: [
        "LED Strip Lighting",
        "False Ceiling Lights",
        "Decorative Light Fitting",
      ]
    },
    {
      icon: "🔧",
      title: "Repair & Maintenance",
      description:
        "Reliable electrical troubleshooting, repairs, and maintenance to keep your electrical systems working properly.",
      items: [
        "Electrical Fault Finding",
        "Light and Fan Repairs",
        "Electrical Upgrades",
      ]
    }
  ]

  return (
    <section
      id="services"
      className="bg-slate-50 text-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6 py-16
        md:py-24">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-green-500 font-semibold
            uppercase tracking-widest text-sm mb-3">
            What We Do
          </p>

          <h2 className="text-3xl md:text-5xl
            font-bold text-blue-600">
            Our Electrical Services
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Reliable electrical solutions for your
            home and business.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2
          lg:grid-cols-4 gap-4">

          {services.map((service, index) => (
            <div
              key={index}
              className="group flex flex-col bg-white
                border border-gray-200 rounded-xl p-6
                shadow-sm hover:shadow-lg hover:-translate-y-1
                hover:border-cyan-500
                transition duration-300"
            >

              {/* Icon */}
              <div className="bg-blue-100 w-10 h-10
                rounded-lg flex items-center
                justify-center text-3xl
                group-hover:bg-yellow-200 transition">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mt-5 text-xl
                font-bold text-slate-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-600
                leading-7">
                {service.description}
              </p>

              {/* Service Details */}
              <ul className="mt-4 space-y-2">
                {service.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-2
                      text-sm text-gray-700"
                  >
                    <span className="font-bold text-green-500">
                      ✓
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Contact Link */}
              <a
                href="/contact"
                className="inline-block mt-5
                  font-semibold text-yellow-700
                  hover:text-yellow-900"
              >
                Make a Plan →
              </a>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 bg-blue-900
          rounded-xl p-5 text-center text-white">

          <h3 className="text-2xl font-bold">
            Need Electrical Work Done?
          </h3>

          <p className="mt-3 text-slate-200">
            Tell us about your project and get in touch.
          </p>

          <a
            href="/contact"
            className="inline-block mt-6
              bg-yellow-300 text-slate-950
              px-6 py-3 rounded-lg font-semibold
              hover:bg-yellow-400 transition"
          >
            Request a Service →
          </a>

        </div>

      </div>
    </section>
  )
}

export default Services
