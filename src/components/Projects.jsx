
import React from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const Projects = () => {
  const projects = [
    {
      number: "01",
      name: "Luma Studio",
      category: "Brand Identity · Web Design",
      description: "A fresh digital identity for a creative lifestyle brand.",
      type: "brand",
      background: "bg-[#E8E0FF]",
      tag: "Branding",
    },
    {
      number: "02",
      name: "Flowspace",
      category: "UI/UX · Web Development",
      description: "A modern platform concept designed for productivity.",
      type: "dashboard",
      background: "bg-[#DDF1F5]",
      tag: "Web Design",
    },
    {
      number: "03",
      name: "Maison",
      category: "E-commerce · Digital Design",
      description: "An elegant online shopping experience for a lifestyle brand.",
      type: "shop",
      background: "bg-[#FFE5D6]",
      tag: "E-commerce",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">

          <div>
            <span className="inline-flex items-center gap-2 bg-[#FFE5D6] text-[#D86F35] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} />
              Our Portfolio
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#17152B] mt-6 leading-tight">
              Ideas we've
              <br />
              <span className="text-[#7555E8]">brought to life.</span>
            </h2>
          </div>

          <p className="text-gray-500 leading-7 max-w-sm">
            Explore a selection of creative concepts showcasing
            how design and technology can work together.
          </p>
        </div>

        {/* Projects */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <article
              key={project.number}
              className={`group ${index === 0 ? "md:col-span-2" : ""}`}
            >
              {/* Project preview */}
              <div className={`${project.background} relative overflow-hidden rounded-[28px] min-h-[300px] md:min-h-[360px] flex items-center justify-center p-8`}>

                {/* First concept */}
                {project.type === "brand" && (
                  <div className="relative w-full max-w-lg bg-[#7555E8] rounded-2xl p-8 md:p-12 rotate-[-3deg] shadow-xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
                    <span className="text-white/60 text-xs tracking-[0.3em]">
                      CREATIVE BRAND CONCEPT
                    </span>

                    <h3 className="text-white text-6xl md:text-8xl font-black mt-10">
                      LUMA<span className="text-[#B6E879]">.</span>
                    </h3>

                    <p className="text-white/70 mt-3">
                      A brighter way to live.
                    </p>

                    <div className="flex justify-end mt-8">
                      <div className="w-12 h-12 rounded-full bg-[#FF9B62] flex items-center justify-center">
                        <ArrowUpRight className="text-white" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Second concept */}
                {project.type === "dashboard" && (
                  <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-5 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                      <span className="font-extrabold text-[#17152B]">
                        flowspace.
                      </span>
                      <span className="text-xs text-gray-400">
                        Dashboard
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-6">
                      <div className="h-20 rounded-xl bg-[#E8E0FF]" />
                      <div className="h-20 rounded-xl bg-[#FFE5D6]" />
                      <div className="h-20 rounded-xl bg-[#E5F5D1]" />
                    </div>

                    <div className="mt-5 bg-[#F6F5FA] rounded-xl p-5">
                      <div className="w-24 h-2 bg-[#7555E8] rounded-full" />
                      <div className="flex items-end gap-3 h-24 mt-5">
                        {[40, 70, 50, 90, 60, 100].map((height, i) => (
                          <div
                            key={i}
                            style={{ height: `${height}%` }}
                            className={`flex-1 rounded-t-md ${
                              i % 2 === 0 ? "bg-[#7555E8]" : "bg-[#B6E879]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Third concept */}
                {project.type === "shop" && (
                  <div className="relative bg-[#FFFDF8] w-full max-w-md rounded-2xl shadow-xl p-6 md:p-8 -rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-2xl text-[#493B31]">
                        MAISON.
                      </span>
                      <span className="text-xs text-gray-500">
                        COLLECTION 2026
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-3">
                      <div className="h-36 bg-[#EBD9C8] rounded-lg flex items-center justify-center">
                        <div className="w-16 h-24 bg-[#B58C70] rounded-t-full" />
                      </div>

                      <div className="h-36 bg-[#E8E0D7] rounded-lg flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-[#A8A18F]" />
                      </div>
                    </div>

                    <p className="font-serif text-xl text-[#493B31] mt-5">
                      Discover the art of living.
                    </p>
                  </div>
                )}

                <span className="absolute top-5 left-5 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-[#17152B]">
                  Concept Project
                </span>
              </div>

              {/* Project details */}
              <div className="flex items-start justify-between gap-4 mt-6">
                <div>
                  <span className="text-xs text-[#7555E8] font-bold uppercase tracking-widest">
                    {project.category}
                  </span>

                  <h3 className="text-2xl font-extrabold text-[#17152B] mt-2">
                    {project.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    {project.description}
                  </p>
                </div>

                <div className="w-12 h-12 shrink-0 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#7555E8] group-hover:text-white group-hover:border-[#7555E8] transition-all">
                  <ExternalLink size={19} />
                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
