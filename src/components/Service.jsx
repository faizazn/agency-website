
import React from "react";
import {
  Code2,
  Palette,
  Layers,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Service = () => {
  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "We build responsive, high-performing websites and web applications tailored to your business needs.",
      icon: Code2,
      color: "bg-[#E8E0FF]",
      accent: "text-[#7555E8]",
    },
    {
      number: "02",
      title: "UI/UX Design",
      description:
        "We create intuitive and engaging digital experiences that make every interaction feel effortless.",
      icon: Palette,
      color: "bg-[#FFE5D6]",
      accent: "text-[#E97838]",
    },
    {
      number: "03",
      title: "Brand Identity",
      description:
        "We shape distinctive visual identities that communicate your values and make your brand memorable.",
      icon: Layers,
      color: "bg-[#E5F5D1]",
      accent: "text-[#679C2F]",
    },
    {
      number: "04",
      title: "Digital Marketing",
      description:
        "We help businesses strengthen their online presence through thoughtful digital strategies.",
      icon: TrendingUp,
      color: "bg-[#DDF1F5]",
      accent: "text-[#27899B]",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-[#E8E0FF] text-[#7555E8] px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
              
              What We Do
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#17152B] leading-tight mt-6">
              Everything you need
              <br />
              to <span className="text-[#7555E8]">grow digitally.</span>
            </h2>
          </div>

          
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative border border-gray-100 rounded-3xl p-7 hover:-translate-y-2 hover:shadow-xl hover:shadow-gray-200/60 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-300">
                    {service.number}
                  </span>

                  <div className={`${service.color} w-12 h-12 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform`}>
                    <Icon size={24} className={service.accent} />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-[#17152B] mt-9">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-500 leading-7 mt-4 min-h-[112px]">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  aria-label={`Discuss ${service.title}`}
                  className={`mt-7 inline-flex items-center gap-2 font-bold text-sm ${service.accent} group-hover:gap-4 transition-all`}
                >
                  Let's discuss
                  <ArrowUpRight size={17} />
                </a>

              </article>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-3xl bg-[#17152B] p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              Have a project in mind?
            </h3>
            <p className="text-gray-400 mt-2">
              Let's find the right digital solution for your business.
            </p>
          </div>

          <a
            href="#contact"
            className="flex items-center gap-3 bg-[#B6E879] text-[#17152B] px-6 py-4 rounded-full font-bold hover:bg-white transition-colors whitespace-nowrap"
          >
            Let's Talk
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Service;
