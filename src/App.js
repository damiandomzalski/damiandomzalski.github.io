import React from "react";
import "./styles/base.css";
import "./styles/hero.css";
import "./styles/showcase.css";
import "./styles/sections.css";
import site from "./data/site.json";
import Nav from "./Components/Nav";
import Hero from "./Components/Hero";
import Manifesto from "./Components/Manifesto";
import Showcase from "./Components/Showcase";
import Archive from "./Components/Archive";
import Numbers from "./Components/Numbers";
import Experience from "./Components/Experience";
import About from "./Components/About";
import Footer from "./Components/Footer";
import useReveal from "./hooks/useReveal";

function App() {
  const { person, products, archive, stats, experience, speaking, skills, education } = site;
  useReveal();

  return (
    <div className="App">
      <a className="skip-link" href="#products">
        Skip to products
      </a>
      <Nav />
      <main>
        <Hero person={person} products={products} />
        <Manifesto text={person.manifesto} />
        <Showcase products={products} />
        <Archive items={archive} />
        <Numbers stats={stats} />
        <Experience experience={experience} skills={skills} education={education} speaking={speaking} />
        <About person={person} />
      </main>
      <Footer person={person} />
    </div>
  );
}

export default App;
