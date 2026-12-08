
import React from "react";

function About() {
  const skills = [
    "House Wiring",
    "False Ceiling Wiring",
    "Light & Fan Installation",
    "Inverter Installation",
    "Electrical Repairs",
    "Electrical Upgrades",
  ];

  return (
    <section
      id="about"
      className="flex min-h-screen flex-col justify-center
      bg-white p-6 text-slate-900 sm:p-12"
    >
      <div className="mx-auto w-full max-w-7xl text-center mb-12">

        {/* About Heading */}
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold
            uppercase tracking-widest text-green-500">
            About Me
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl text-blue-600">
            Your Trusted Electrical Partner
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Learn about my electrical education, experience,
            and commitment to providing safe and reliable
            electrical services.
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 items-center
          gap-10 md:grid-cols-2">

          {/* Electrician Photo */}
          <div className="overflow-hidden rounded-2xl
            bg-slate-100 shadow-lg">
            <img
              src="/profile2.png"
              alt="Bunny, electrician at BUNNY's Electrical Services"
              className="h-80 w-full object-cover sm:h-160"
            />
          </div>

          {/* Personal Information */}
          <div>

            <h2 className="text-3xl font-bold leading-tight
              md:text-4xl">
              Hello, I'm Bunny
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-800">
              I am an electrician with a 24-month pre-diploma
              in Electrical Engineering and 1.5 years of
              apprenticeship experience.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-800">
              I am currently working as an electrician in the
              local market, where I continue to develop my
              practical skills and provide electrical services
              to homes and businesses.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-800">
              My goal is to deliver quality electrical work
              with a strong focus on safety, reliability,
              and customer satisfaction.
            </p>

            {/* Education */}
            <div className="mt-8 rounded-xl border
              border-gray-200 bg-slate-50 p-5">

              <h3 className="text-xl font-bold text-slate-900">
                My Education & Experience
              </h3>

              <p className="mt-3 leading-7 text-gray-700">
                <span className="font-semibold">
                  Education:
                </span>{" "}
                24-month Pre-Diploma in Electrical Engineering
              </p>

              <p className="mt-2 leading-7 text-gray-700">
                <span className="font-semibold">
                  Experience:
                </span>{" "}
                1.5 years as an apprentice and currently
                working as an electrician.
              </p>

            </div>

          </div>
        </div>

        {/* Electrical Skills */}
        <div className="mt-16">

          <p className="mb-4 text-sm font-semibold
            uppercase tracking-widest text-green-500">
            What I Do
          </p>

          <h2 className="text-3xl font-bold leading-tight
            md:text-4xl">
            My Electrical Skills
          </h2>

          <p className="mt-4 max-w-2xl text-lg
            leading-8 text-gray-800">
            I provide practical electrical solutions
            for residential and commercial needs.
          </p>

          <div className="mt-8 grid grid-cols-1
            gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-4
                  rounded-xl border border-gray-200
                  bg-white p-5 shadow-sm transition
                  duration-300 hover:-translate-y-1
                  hover:border-cyan-500 hover:shadow-md"
              >
                <span className="flex h-10 w-10
                  shrink-0 items-center justify-center
                  rounded-lg bg-yellow-100 text-xl">
                  ⚡
                </span>

                <h3 className="font-semibold text-slate-900">
                  {skill}
                </h3>

              </div>
            ))}

          </div>
        </div>


      </div>
    </section>
  );
}

export default About;
