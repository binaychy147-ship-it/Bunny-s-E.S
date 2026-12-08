
import React from "react";

const projects = [
    {
        title: "Electrical Wiring",
        category: "Wiring & Installation",
        video: "/falseceillingwiring.mp4",
    },
    {
        title: "Lightening Decoration",
        category: "Lighting Solutions",
        video: "deco.mp4",
    },
    {
        title: "RCC Slab Electrical Conduit Installation",
        category: "Wiring & Installation",
        video: "rccslab.mp4",
    },

];

function Gallery() {
    return (
        <section className="flex min-h-screen flex-col justify-center
      bg-white p-6 text-slate-900 sm:p-12">

            {/* Heading */}
            <div className="mx-auto w-full max-w-7xl text-center mb-12">

                <p className="mb-4 text-sm font-semibold
            uppercase tracking-widest text-green-500">
                    Our Work
                </p>

                <h1 className="text-4xl font-bold leading-tight md:text-5xl text-blue-600">
                    Our Electrical Projects
                </h1>

                <p className="mt-4 text-gray-600 text-lg">
                    Explore our electrical installations, repair work,
                    and completed projects. We provide reliable and
                    professional electrical services.
                </p>

            </div>

            {/* Gallery Images */}
            <div className="mx-auto grid w-full max-w-6xl
        grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="group overflow-hidden rounded-xl
              border border-gray-200 bg-white shadow-md
              transition duration-300 hover:-translate-y-2
              hover:border-cyan-500 hover:shadow-xl"
                    >

                        {/* Project Image/video */}
                        <div className="overflow-hidden">
                            {project.video ? (
                                <video
                                    src={project.video}
                                    controls
                                    className="h-64 w-full object-cover"
                                />
                            ) : (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-64 w-full object-cover
                    transition duration-500
                    group-hover:scale-110"
                                />
                            )}
                        </div>

                        {/* Project Details */}
                        <div className="p-5">

                            <p className="mb-2 text-sm font-semibold
                text-green-500">
                                {project.category}
                            </p>

                            <h2 className="text-xl font-bold text-slate-900">
                                {project.title}
                            </h2>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}

export default Gallery;
