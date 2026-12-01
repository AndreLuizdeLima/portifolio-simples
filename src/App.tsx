import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Technologies from './components/Technologies';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="page-shell">
        <Header />
        <main id="conteudo" tabIndex={-1}>
          <Hero />
          <Services />
          <Projects />
          <About />
          <Technologies />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
