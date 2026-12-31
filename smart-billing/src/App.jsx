import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Features    from './components/Features';
import WhyChoose   from './components/WhyChoose';
import HowItWorks  from './components/HowItWorks';
import ImageStrip  from './components/ImageStrip';
import Industries  from './components/Industries';
import Download    from './components/Download';
import Pricing     from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ         from './components/FAQ';
import Contact     from './components/Contact';
import Footer      from './components/Footer';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <WhyChoose />
        <HowItWorks />
        <ImageStrip />
        <Industries />
        <Download />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollTopBtn />
    </>
  );
}

function ScrollTopBtn() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to top"
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 999,
        width: 42, height: 42,
        background: 'var(--green)', color: 'white',
        border: 'none', borderRadius: '50%',
        fontSize: 18, cursor: 'pointer',
        boxShadow: '0 4px 16px rgba(22,163,74,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 6px 22px rgba(22,163,74,0.5)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(22,163,74,0.4)'; }}
    >
      ↑
    </button>
  );
}
