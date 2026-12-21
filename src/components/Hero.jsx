
import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Code2,
  Palette,
  Megaphone,
  MousePointer2,
} from "lucide-react";

const Hero = () => {
  const services = [
    { icon: Code2, name: "Web Development", color: "bg-[#D9D0FF]" },
    { icon: Palette, name: "Creative Design", color: "bg-[#FFE0CC]" },
    { icon: Megaphone, name: "Digital Marketing", color: "bg-[#DDF5B8]" },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF9F6] min-h-[650px]"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-200/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left: Hero content */}
          <div className="space-y-8">

            

            {/* Main heading */}
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-extrabold leading-[1.08] tracking-tight text-[#17152B]">
                Ideas into
                <br />
                <span className="relative inline-block text-[#7555E8]">
                  Impactful
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C75 1 210 1 297 8"
                      stroke="#FF9B62"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                Digital Experiences.
              </h1>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-base md:text-lg leading-8 max-w-lg">
              We help ambitious businesses stand out through creative design,
              powerful websites and digital strategies that drive real growth.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-3 bg-[#7555E8] text-white px-7 py-4 rounded-full font-semibold shadow-lg shadow-purple-200 hover:bg-[#6040D0] hover:-translate-y-1 transition-all duration-300"
              >
                Start a Project
                <ArrowUpRight
                  size={19}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>

              <a
                href="#projects"
                className="flex items-center gap-2 text-[#17152B] font-semibold hover:text-[#7555E8] transition-colors"
              >
                Explore Our Work
                <ArrowRight size={18} />
              </a>
            </div>

          </div>

          {/* Right: Creative visual composition */}
          <div className="relative max-w-xl mx-auto w-full h-[430px] md:h-[500px]">

            {/* Main purple shape */}
            <div className="absolute top-10 right-4 md:right-10 w-[270px] h-[290px] md:w-[340px] md:h-[350px] bg-[#7555E8] rounded-[45%_55%_60%_40%/45%_40%_60%_55%] rotate-[-8deg]" />

            {/* Orange circle */}
            <div className="absolute top-0 right-5 md:right-10 w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#FF9B62] flex items-center justify-center shadow-lg rotate-12">
              
            </div>

            {/* Lime shape */}
            <div className="absolute bottom-8 left-0 md:left-4 w-28 h-28 md:w-36 md:h-36 rounded-[30px] bg-[#B6E879] rotate-[-15deg] flex items-center justify-center">
              <MousePointer2 size={48} className="text-[#26351C]" />
            </div>

            {/* Central white card */}
            <div className="absolute top-28 left-10 md:left-16 bg-white w-[245px] md:w-[285px] rounded-3xl p-6 shadow-2xl shadow-purple-950/15 rotate-[-4deg]">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <p className="text-xs text-gray-400 font-medium">
                    YOUR NEXT BIG IDEA
                  </p>
                  <h3 className="text-xl font-extrabold text-[#17152B] mt-1">
                    Think. Create.
                    <br />
                    <span className="text-[#7555E8]">Make it happen.</span>
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] flex items-center justify-center">
                  
                </div>
              </div>

              <div className="space-y-3">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.name}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF9F6]"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg ${service.color} flex items-center justify-center`}
                      >
                        <Icon size={20} className="text-[#17152B]" />
                      </div>

                      <span className="text-sm font-bold text-[#17152B]">
                        {service.name}
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="ml-auto text-gray-400"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-8 right-0 md:right-2 bg-[#17152B] text-white rounded-2xl px-5 py-4 shadow-xl rotate-3">
              <p className="text-xs text-gray-400">OUR MINDSET</p>
              <p className="font-bold text-lg">Think Different</p>
            </div>

           
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
