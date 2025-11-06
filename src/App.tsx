import { LanguageProvider } from './contexts/LanguageContext';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Products } from './components/Products';
import { Discount } from './components/Discount';
import { FAQ } from './components/FAQ';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Hero />
        <About />
        <Products />
        <Discount />
        <FAQ />
        <Testimonials />
        <Contact />
      </div>
    </LanguageProvider>
  );
}

export default App;
