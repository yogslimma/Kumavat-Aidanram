import React, { useEffect } from "react";
import { Toaster } from "sonner";
import useLenis from "@/hooks/useLenis";

import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import EditorialMarquee from "@/components/site/EditorialMarquee";
import TaglineCallout from "@/components/site/TaglineCallout";
import About from "@/components/site/About";
import Clients from "@/components/site/Clients";
import CompanyProfile from "@/components/site/CompanyProfile";
import Manifesto from "@/components/site/Manifesto";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Testimonials from "@/components/site/Testimonials";
import DiscussProject from "@/components/site/DiscussProject";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingActions from "@/components/site/FloatingActions";

import "@/App.css";

function App() {
  useLenis();
  useEffect(() => {
    document.title = "Kumavat Aidanram · Interior & Civil Contracting Firm";
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <EditorialMarquee />
        <TaglineCallout />
        <About />
        <Clients />
        <CompanyProfile />
        <Manifesto />
        <Projects />
        <Services />
        <Testimonials />
        <DiscussProject />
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
