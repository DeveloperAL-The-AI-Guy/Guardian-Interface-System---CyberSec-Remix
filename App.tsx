import React, { useState, useEffect } from 'react';
import { CyberSecPage } from './components/GuardianPage';
import { FinTechPage } from './components/FinTechPage';
import { BioTechPage } from './components/BioTechPage';
import { Layers, Activity, DollarSign } from 'lucide-react';

const App: React.FC = () => {
  const [page, setPage] = useState<'cyber' | 'fintech' | 'bio'>('cyber');

  // Dynamic Title Management
  useEffect(() => {
    const titles = {
      cyber: 'Guardian | CyberSec Interface',
      fintech: 'Quantum Ledger | High-Frequency Trading',
      bio: 'NeuraLink | Organic Computation'
    };
    document.title = titles[page];
  }, [page]);

  return (
    <>
      {page === 'cyber' && <CyberSecPage />}
      {page === 'fintech' && <FinTechPage />}
      {page === 'bio' && <BioTechPage />}

      {/* Remix Switcher Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 bg-black/80 backdrop-blur-md rounded-full border border-white/10 shadow-2xl">
        <button 
            onClick={() => setPage('cyber')}
            className={`p-3 rounded-full transition-all ${page === 'cyber' ? 'bg-guardian-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
            title="Cyber Security"
        >
            <Layers size={20} />
        </button>
        <button 
            onClick={() => setPage('fintech')}
            className={`p-3 rounded-full transition-all ${page === 'fintech' ? 'bg-fintech-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
            title="FinTech"
        >
            <DollarSign size={20} />
        </button>
        <button 
            onClick={() => setPage('bio')}
            className={`p-3 rounded-full transition-all ${page === 'bio' ? 'bg-bio-primary text-black' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
            title="BioTech"
        >
            <Activity size={20} />
        </button>
      </div>
    </>
  );
};

export default App;