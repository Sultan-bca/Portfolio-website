import React from "react";

import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Service from "./Components/Service/Service";
import Project from "./Components/Project/Project";
import Contact from "./Components/Contact/Contact";

const App = () => {
  return (
    <>
      <Navbar />

      {/* ONE PAGE – ALL SECTIONS */}
      <Hero />
      <About />
      <Skills />
      <Service />
      <Project />
      <Contact />

      <Footer />
    </>
  );
};

export default App;
