import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Differentials from './components/Differentials';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import TermsOfUse from './pages/TermsOfUse';
import PrivacyPolicy from './pages/PrivacyPolicy';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    // Helper to find or create canonical link tag
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    // Find Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    let ogDesc = document.querySelector('meta[property="og:description"]');
    let ogUrl = document.querySelector('meta[property="og:url"]');
    let metaDesc = document.querySelector('meta[name="description"]');

    if (currentPath === '/termos-de-uso') {
      document.title = 'Termos de Uso | Nexus Sites BR';
      if (metaDesc) metaDesc.setAttribute('content', 'Conheça os Termos de Uso e as condições de contratação de serviços digitais e sites da Nexus Sites BR.');
      canonical.setAttribute('href', 'https://nexus-sites-br.vercel.app/termos-de-uso');
      if (ogTitle) ogTitle.setAttribute('content', 'Termos de Uso | Nexus Sites BR');
      if (ogDesc) ogDesc.setAttribute('content', 'Conheça os Termos de Uso e as condições de contratação de serviços digitais e sites da Nexus Sites BR.');
      if (ogUrl) ogUrl.setAttribute('content', 'https://nexus-sites-br.vercel.app/termos-de-uso');
    } else if (currentPath === '/politica-de-privacidade') {
      document.title = 'Política de Privacidade | Nexus Sites BR';
      if (metaDesc) metaDesc.setAttribute('content', 'Leia a nossa Política de Privacidade para entender como protegemos suas informações de contato em conformidade com a LGPD.');
      canonical.setAttribute('href', 'https://nexus-sites-br.vercel.app/politica-de-privacidade');
      if (ogTitle) ogTitle.setAttribute('content', 'Política de Privacidade | Nexus Sites BR');
      if (ogDesc) ogDesc.setAttribute('content', 'Leia a nossa Política de Privacidade para entender como protegemos suas informações de contato em conformidade com a LGPD.');
      if (ogUrl) ogUrl.setAttribute('content', 'https://nexus-sites-br.vercel.app/politica-de-privacidade');
    } else {
      // Restore Home
      document.title = 'Nexus Sites BR | Criação de Sites Profissionais';
      if (metaDesc) metaDesc.setAttribute('content', 'Criação de sites profissionais para empresas, academias, lojas, clínicas e prestadores de serviço. Atendimento em Propriá - Sergipe, Aracaju - Sergipe e todo o Brasil.');
      canonical.setAttribute('href', 'https://nexus-sites-br.vercel.app/');
      if (ogTitle) ogTitle.setAttribute('content', 'Nexus Sites BR | Criação de Sites Profissionais');
      if (ogDesc) ogDesc.setAttribute('content', 'Criação de sites profissionais para empresas, academias, lojas, clínicas e prestadores de serviço. Atendimento em Propriá - Sergipe, Aracaju - Sergipe e todo o Brasil.');
      if (ogUrl) ogUrl.setAttribute('content', 'https://nexus-sites-br.vercel.app/');
    }
  }, [currentPath]);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-brand-blue/35 selection:text-white">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      {currentPath === '/termos-de-uso' ? (
        <TermsOfUse onNavigate={navigate} />
      ) : currentPath === '/politica-de-privacidade' ? (
        <PrivacyPolicy onNavigate={navigate} />
      ) : (
        <main>
          <Hero />
          <About />
          <Services />
          <HowItWorks />
          <Portfolio />
          <Pricing />
          <Differentials />
          <Testimonials />
          <Contact />
        </main>
      )}
      <Footer onNavigate={navigate} />
      <FloatingWhatsapp />
    </div>
  );
}
