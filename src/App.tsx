import { Download } from './components/Download';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { MarqueeStrip } from './components/MarqueeStrip';

export function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <Highlights />
        <Features />
        <Download />
      </main>
      <Footer />
    </div>
  );
}

export default App;
