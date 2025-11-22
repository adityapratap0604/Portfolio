import { NavBar } from "./Components/Navbar/NavBar";
import Intro from "./Components/Intro/intro";
import Skills from "./Components/Skills/skills";
import Project from "./Components/projects/project";
import Footer from "./Components/Footer/footer";
import Contact from "./Components/Contact/contact";

function App() {
  return (
    <div className="App">
      <NavBar />
      <Intro />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
