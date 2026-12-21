
import React from "react";
import {
  ArrowUpRight,
  Lightbulb,
  Target,
  Rocket,
  Sparkles,
} from "lucide-react";

const Expertise = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Creative Thinking",
      description: "Fresh ideas and thoughtful solutions for every challenge.",
      color: "bg-[#E8E0FF]",
    },
    {
      icon: Target,
      title: "Purpose Driven",
      description: "Every design and feature has a clear purpose.",
      color: "bg-[#FFE5D6]",
    },
    {
      icon: Rocket,
      title: "Growth Focused",
      description: "Digital experiences built to help businesses move forward.",
      color: "bg-[#E5F5D1]",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Visual */}
          <div className="relative min-h-[450px] flex items-center justify-center">

            <div className="absolute w-[330px] h-[330px] md:w-[420px] md:h-[420px] rounded-full bg-[#E9E1FF]" />

            <div className="relative z-10 w-full max-w-[430px] bg-[#7555E8] rounded-[35px] p-8 md:p-10 rotate-[-4deg] shadow-2xl shadow-purple-200">

              <div className="flex justify-between items-start">
                <div>
                  <p className="text-purple-200 text-xs font-bold tracking-widest uppercase">
                    Beyond Digital
                  </p>

                  <h3 className="text-white text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
                    Think
                    <br />
                    Different.
                    <br />
                    Create
                    <br />
                    Something
                    <span className="text-[#B6E879]"> Great.</span>
                  </h3>
                </div>

                
              </div>

              <div className="mt-12 flex justify-between items-end">
                <span className="text-white/60 text-xs tracking-widest">
                  NEXORA STUDIO
                </span>

                <div className="w-14 h-14 rounded-full bg-[#B6E879] flex items-center justify-center text-[#17152B]">
                  <ArrowUpRight size={28} />
                </div>
              </div>
            </div>

          </div>

          {/* Content */}
          <div>
           

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#17152B] leading-tight mt-6">
              We turn bold ideas into
              <span className="text-[#7555E8]"> digital reality.</span>
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              NEXORA is a creative digital agency focused on helping
              businesses build a stronger presence online.
              We combine design, technology and strategy to create
              meaningful digital experiences.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              From the first idea to the final launch, we believe
              every project deserves creativity, attention to detail
              and a clear vision.
            </p>

            <div className="space-y-5 mt-10">
              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                      <Icon size={23} className="text-[#17152B]" />
                    </div>

                    <div>
                      <h4 className="font-bold text-[#17152B]">
                        {item.title}
                      </h4>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 mt-9 font-bold text-[#7555E8] hover:gap-4 transition-all"
            >
              Discover what we do
              <ArrowUpRight size={19} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Expertise;
