
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Companies from "./components/Companies";
import Expertise from "./components/Expertise";
import Service from "./components/Service";
import Projects from "./components/Projects";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Companies />
        <Expertise />
        <Service />
        <Projects/>
        <WhyChooseUs />
        <Contact />
      </main>
    </>
  );
};

export default App;
