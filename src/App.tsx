import { Download } from './components/Download';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';

export function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <Features />
        <Download />
        <GitHubSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
