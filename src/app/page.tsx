import Hero from "./components/Hero/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Volunteering from "./components/Volunteering";
import Blogs from "./components/Blogs";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Hero />
      <AboutMe />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Volunteering />
      <Blogs />
      <Resume />
      <Contact />
    </main>
  );
}
