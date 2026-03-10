import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import BlockchainFuture from './components/BlockchainFuture';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import BotpressChat from './components/BotpressChat';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BotpressChat />
        <Features />
        <Stats />
        <BlockchainFuture />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
