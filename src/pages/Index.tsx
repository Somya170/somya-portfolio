import { useState, useEffect } from "react";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll<HTMLElement>(".portfolio-content > section:not(:first-child)");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0 });

    sections.forEach((section) => {
      section.classList.add("reveal-section");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("reveal-section", "is-visible"));
    };
  }, [loading]);

  return (
    <>
      {loading && <Loader onLoadComplete={() => setLoading(false)} />}
      
      <div className={`portfolio-content transition-opacity duration-500 ${loading ? "opacity-0" : "opacity-100"}`}>
        <Hero />
        <Gallery />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Achievements />
        <Education />
        <Contact />
        
        {/* Footer */}
        <footer className="py-8 px-4 text-center border-t border-border bg-card/50">
          <p className="text-sm text-muted-foreground font-mono">
            <span className="text-primary">$</span> © 2026 Somya Jaiswal. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  );
};

export default Index;
