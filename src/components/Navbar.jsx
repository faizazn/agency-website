
import React, { useState } from "react";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Why choose us", href: "#whychooseus" },
    { name: "Contact us", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#7555E8] flex items-center justify-center text-white">
              <Sparkles size={23} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-[#17152B]">
              NEXORA<span className="text-[#7555E8]">.</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-gray-600 hover:text-[#7555E8] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="group flex items-center gap-2 bg-[#17152B] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#7555E8] transition-all duration-300"
            >
              Let's Talk
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-[#17152B]"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 pt-2 border-t border-gray-100">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 rounded-lg text-sm font-semibold text-gray-700 hover:bg-purple-50 hover:text-[#7555E8] transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 bg-[#7555E8] text-white px-5 py-3 rounded-full text-sm font-semibold"
              >
                Let's Talk
                <ArrowUpRight size={17} />
              </a>
            </nav>
          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;
