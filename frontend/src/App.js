import React, { useEffect } from "react";
import { Toaster } from "sonner";
import useLenis from "@/hooks/useLenis";

import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import EditorialMarquee from "@/components/site/EditorialMarquee";
import Clients from "@/components/site/Clients";
import Manifesto from "@/components/site/Manifesto";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingActions from "@/components/site/FloatingActions";

import "@/App.css";

function App() {
  useLenis();
  useEffect(() => {
    document.title = "Kumavat Aidanram · Civil & Interior Studio";
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <EditorialMarquee />
        <Clients />
        <Manifesto />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#121212",
            color: "#f3f2ee",
            border: "1px solid rgba(255,255,255,0.1)",
            fontFamily: "Manrope, sans-serif",
            letterSpacing: "0.02em",
          },
        }}
      />
    </div>
  );
}

export default App;
