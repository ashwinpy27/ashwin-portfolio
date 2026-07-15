import BackgroundGlow from "@/components/BackgroundGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Languages from "@/components/Languages";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* Dynamic Background Network & Glows */}
      <BackgroundGlow />

      {/* Navigation menu */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative flex flex-col w-full">
        {/* Hero Banner */}
        <Hero />

        {/* Professional Summary */}
        <About />

        {/* Timeline of Qualifications */}
        <Education />

        {/* Internship Experience */}
        <Experience />

        {/* Highlighted Projects */}
        <Projects />

        {/* Technical Stack Languages */}
        <Skills />

        {/* Certifications and Coursework */}
        <Certifications />

        {/* Achievements and Activities */}
        <Achievements />

        {/* Languages Known */}
        <Languages />

        {/* Contact details and footer */}
        <Contact />
      </main>
    </>
  );
}
