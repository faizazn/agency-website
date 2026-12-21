
import React from "react";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const email = data.get("email");
    const service = data.get("service");
    const message = data.get("message");

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:hello@nexora.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="bg-[#17152B] rounded-[35px] overflow-hidden relative">

          <div className="absolute top-0 right-0 w-80 h-80 bg-[#7555E8]/30 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF9B62]/20 blur-3xl rounded-full" />

          <div className="relative grid lg:grid-cols-2 gap-14 p-8 md:p-14 lg:p-16">

            {/* Contact information */}
            <div className="text-white">
              <span className="inline-flex items-center gap-2 bg-white/10 text-[#B6E879] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                <Sparkles size={14} />
                Let's Connect
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mt-8">
                Have an idea?
                <br />
                Let's make it
                <span className="text-[#B6E879]"> happen.</span>
              </h2>

              <p className="text-gray-400 leading-8 mt-6 max-w-md">
                Whether you have a clear vision or just the beginning
                of an idea, we'd love to hear about your project.
              </p>

              <div className="space-y-5 mt-12">
                <a
                  href="mailto:hello@nexora.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Mail className="text-[#B6E879]" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Email us</p>
                    <p className="font-semibold group-hover:text-[#B6E879] transition-colors">
                      hello@nexora.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <MessageCircle className="text-[#FF9B62]" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Let's collaborate</p>
                    <p className="font-semibold">Your next project starts here.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-7 md:p-9 space-y-5"
            >
              <h3 className="text-2xl font-extrabold text-[#17152B]">
                Tell us about your project.
              </h3>

              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-[#F8F8FA] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7555E8] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-[#F8F8FA] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7555E8] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-semibold text-gray-700 mb-2">
                  What do you need?
                </label>

                <select
                  id="contact-service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full bg-[#F8F8FA] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7555E8] transition-colors"
                >
                  <option value="" disabled>Select a service</option>
                  <option>Web Development</option>
                  <option>UI/UX Design</option>
                  <option>Brand Identity</option>
                  <option>Digital Marketing</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Tell us more
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Describe your project..."
                  className="w-full bg-[#F8F8FA] border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#7555E8] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 bg-[#7555E8] text-white py-4 rounded-xl font-bold hover:bg-[#6040D0] transition-colors"
              >
                Send Message
                <ArrowUpRight size={19} />
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
