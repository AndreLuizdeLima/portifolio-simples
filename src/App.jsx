import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Technologies from './components/Technologies';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#sobre">Pular para o conteúdo</a>
      <div className="page-shell">
        <Header />
        <main>
          <Hero />
          <About />
          <Technologies />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
