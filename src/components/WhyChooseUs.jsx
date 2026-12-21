
import React from "react";
import {
  Lightbulb,
  Users,
  Zap,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Lightbulb,
      title: "Creative Approach",
      description: "We think beyond the ordinary to create ideas that make your brand stand out.",
      color: "bg-[#E8E0FF]",
      iconColor: "text-[#7555E8]",
    },
    {
      icon: Users,
      title: "Client Focused",
      description: "Your goals guide every decision, from the first conversation to the final result.",
      color: "bg-[#FFE5D6]",
      iconColor: "text-[#E97838]",
    },
    {
      icon: Zap,
      title: "Modern Technology",
      description: "We use modern tools and technologies to build reliable digital solutions.",
      color: "bg-[#E5F5D1]",
      iconColor: "text-[#679C2F]",
    },
    {
      icon: HeartHandshake,
      title: "Built on Collaboration",
      description: "We believe the best results come from open communication and teamwork.",
      color: "bg-[#DDF1F5]",
      iconColor: "text-[#27899B]",
    },
  ];

  return (
    <section className="py-24 bg-white" id="whychooseus">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <span className="inline-block bg-[#E5F5D1] text-[#679C2F] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              Why Choose Us
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#17152B] leading-tight mt-6">
              More than an agency.
              <br />
              <span className="text-[#7555E8]">Your creative partner.</span>
            </h2>

            <p className="text-gray-500 leading-8 mt-6 max-w-lg">
              Great digital experiences don't happen by accident.
              They come from understanding your vision, asking the
              right questions and combining creativity with technology.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-9 bg-[#17152B] text-white px-6 py-4 rounded-full font-semibold hover:bg-[#7555E8] transition-colors"
            >
              Work With Us
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="p-7 rounded-3xl bg-[#FAF9F6] border border-gray-100 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className={`${reason.color} w-14 h-14 rounded-2xl flex items-center justify-center`}>
                    <Icon size={26} className={reason.iconColor} />
                  </div>

                  <h3 className="font-extrabold text-lg text-[#17152B] mt-6">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-7 mt-3">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
