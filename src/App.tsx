// ...other imports

import About from "./components/about";
import Contact from "./components/contact";
import Header from "./components/header";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Skills from "./components/skills"; 

const App: React.FC = () => {
  return (
    <>
      <Hero />
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
};

export default App;
