import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
      <footer className="text-center text-secondary py-4">
        <p className="mb-0">
          Hecho con React + Bootstrap · {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
}

export default App;
