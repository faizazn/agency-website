
import React from "react";
import { Code2, Palette, Layers, TrendingUp, Sparkles } from "lucide-react";

const Companies = () => {
  const highlights = [
    { name: "Web Development", icon: Code2 },
    { name: "UI / UX Design", icon: Palette },
    { name: "Brand Identity", icon: Layers },
    { name: "Digital Growth", icon: TrendingUp },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-gray-400 mb-8">
          Creative solutions. Meaningful results.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-7">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="flex items-center gap-3 text-gray-500 hover:text-[#7555E8] transition-colors duration-300"
              >
                <Icon size={21} />
                <span className="font-bold text-sm md:text-base">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>

       
      </div>
    </section>
  );
};

export default Companies;
