
import Navbar from "./components/NavBar/navbar";
import Intro from "./components/Intro/intro";
import Skills from "./components/Skills/skills";
import Project from "./components/Projects/works";
import Contact from "./components/Contacts/contact";
import About from "./components/About/about";
function App() {
  return (
    <div className="App">
      <Navbar />
      <Intro />
      <Skills />
      <Project />
      <About />
      <Contact />
      {/* Add other components here as needed */}
    </div>
  );
}

export default App;
