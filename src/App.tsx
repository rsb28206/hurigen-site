import Header from './components/Header';
import FuriganaConverter from './components/FuriganaConverter';
import AboutSection from './components/AboutSection';
import AdSpace from './components/AdSpace';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#121212]">
      {/* Top Ad Banner */}
      <div className="w-full bg-[#121212] border-b border-white/5 py-2">
        <div className="max-w-7xl mx-auto px-4">
          <AdSpace size="leaderboard" />
        </div>
      </div>

      <Header />

      <FuriganaConverter />

      {/* Bottom Ad Banner */}
      <div className="container mx-auto px-4 py-8">
        <AdSpace size="banner" />
      </div>

      <AboutSection />

      <Footer />
    </div>
  );
}

export default App;
