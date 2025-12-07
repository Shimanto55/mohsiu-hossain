import React, { useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Expertise from "./components/Expertise.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  // smooth scrolling for menu links
  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    const handler = (e) => {
      const targetId = e.currentTarget.getAttribute("href");
      if (targetId && targetId.length > 1) {
        e.preventDefault();
        document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    };
    links.forEach((link) => link.addEventListener("click", handler));
    return () => links.forEach((link) => link.removeEventListener("click", handler));
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container footer-content">
          <p>&copy; {new Date().getFullYear()} Mohsiu Hossain. All rights reserved.</p>
          <p className="footer-sub">Portfolio site built with React &amp; Vite.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
