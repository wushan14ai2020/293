
import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { AsciiBackground } from './components/AsciiBackground';
import { PortfolioCard } from './components/PortfolioCard';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar />

      <main className="relative min-h-screen">
        <AsciiBackground />

        <div className="relative pt-10">
          <PortfolioCard />
          
          <div className="max-w-4xl mx-auto px-4 pb-40 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/30 backdrop-blur-2xl p-10 rounded-[40px] border border-white/40 shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                <h2 className="text-2xl font-black mb-4 text-gray-900">About Me</h2>
                <p className="text-gray-800 font-medium leading-relaxed">
                  I'm a senior frontend engineer specializing in building high-performance, visually stunning web applications. 
                  My focus is on the intersection of clean code and exceptional UI/UX design.
                </p>
              </div>
              <div className="bg-white/30 backdrop-blur-2xl p-10 rounded-[40px] border border-white/40 shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                <h2 className="text-2xl font-black mb-4 text-gray-900">Technical Focus</h2>
                <p className="text-gray-800 font-medium leading-relaxed">
                  Deeply experienced in React, TypeScript, and the Gemini API ecosystem. 
                  Always pushing the boundaries of what's possible in the browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-16 text-center text-gray-800/60 font-bold text-sm bg-white/10 backdrop-blur-md border-t border-white/20">
        <p>&copy; {new Date().getFullYear()} Creative.dev • Made with passion.</p>
      </footer>
    </div>
  );
};

export default App;
