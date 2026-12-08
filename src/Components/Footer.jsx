import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#020817] px-6 py-16 text-white md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand Section */}
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="text-6xl font-extrabold text-blue-600">
                BES
              </div>

              <h2 className="text-3xl font-bold">
                Bunny's <span className="text-blue-500">Electrical Services</span>
              </h2>
            </div>

            <p className="max-w-md text-lg leading-8 text-gray-300">
             An electrician passionate about providing safe, reliable, and quality electrical services.
            </p>

            {/* Social Icons */}
            <div className="mt-8 flex gap-5">
              {[FaGithub, FaLinkedinIn, FaYoutube, FaTwitter].map(
                (Icon, index) => (
                  <div
                    key={index}
                    className="flex h-16 w-16 items-center justify-center
                    rounded-full bg-slate-800 text-white
                    transition-all duration-300 hover:bg-blue-600"
                  >
                    <Icon size={27} />
                  </div>
                )
              )}
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-8 text-3xl font-bold">
              GET IN TOUCH
            </h3>

            <div className="space-y-6 text-lg text-gray-300">

              <div className="flex items-center gap-5">
                <FaEnvelope size={25} className="shrink-0 text-white" />
                <span>binaychy147@gmail.com
                    binaychaudhary421@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-5">
                <FaMapMarkerAlt size={25} className="shrink-0 text-white" />
                <span>Belauri, Nepal</span>
              </div>

              <div className="flex items-center gap-5">
                <FaPhoneAlt size={25} className="shrink-0 text-white" />
                <span>+977 9763818420 / 9812771649</span>
              </div>

            </div>

            <button
              type="button"
              className="mt-10 rounded-full bg-blue-600 px-12 py-5
              text-lg font-semibold transition-all duration-300
              hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30"
            >
              Let's Talk
            </button>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="mb-8 text-3xl font-bold">
              STAY CONNECTED
            </h3>

            <p className="mb-8 text-lg leading-8 text-gray-300">
              “Get electrical safety tips, service updates, and special offers from Bunny's Electrical services.”
            </p>

            <div className="flex items-center rounded-full bg-slate-900 p-1.5">

              <input
                type="email"
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-5 py-4
                text-white outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                className="rounded-full bg-blue-600 px-7 py-4
                font-semibold transition-all duration-300
                hover:bg-blue-700"
              >
                Subscribe
              </button>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-24 text-center text-lg text-gray-300">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-blue-500">
            Bunny's Electrical Service.
          </span>{" "}
          All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;