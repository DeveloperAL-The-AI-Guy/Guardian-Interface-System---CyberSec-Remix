import React from 'react';
import { OrbitalCanvas } from './OrbitalCanvas';
import { MagneticButton } from './MagneticButton';
import { FINTECH_CONFIG } from '../constants';
import { Globe, TrendingUp, Shield, Zap, Server, Lock } from 'lucide-react';

export const FinTechPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-fintech-bg text-white selection:bg-fintech-primary selection:text-fintech-bg overflow-hidden font-sans">
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,_#112240_0%,_#0A192F_50%)] z-0" />
        
        <OrbitalCanvas config={FINTECH_CONFIG} className="z-10 opacity-30" />

        <div className="relative z-20 flex flex-col min-h-screen">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-8 bg-fintech-bg/80 backdrop-blur-md border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-fintech-primary rounded-sm flex items-center justify-center text-fintech-bg font-bold text-xl">Q</div>
                    <span className="font-display font-bold text-xl tracking-wide">QUANTUM LEDGER</span>
                </div>
                <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                    <a href="#markets" className="hover:text-fintech-primary transition-colors">Markets</a>
                    <a href="#exchange" className="hover:text-fintech-primary transition-colors">Exchange</a>
                    <a href="#institutional" className="hover:text-fintech-primary transition-colors">Institutional</a>
                </nav>
                <button className="border border-fintech-primary text-fintech-primary px-6 py-2 rounded-sm text-sm font-bold uppercase tracking-wider hover:bg-fintech-primary hover:text-fintech-bg transition-colors">
                    Client Login
                </button>
            </header>

            <main className="flex-grow w-full pt-32">
                {/* Markets / Hero Section */}
                <section id="markets" className="flex flex-col justify-center px-8 md:px-24 max-w-7xl mx-auto w-full min-h-[90vh]">
                    <div className="max-w-3xl space-y-8">
                        <h5 className="text-fintech-primary font-mono text-sm tracking-[0.2em] uppercase">High Frequency Architecture</h5>
                        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                            Algorithmic <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Sovereignty</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-lg leading-relaxed border-l-2 border-fintech-primary pl-6">
                            Execute global transactions with quantum-resistant security and zero-latency settlement layers.
                        </p>
                        
                        <div className="flex gap-6 pt-4">
                            <MagneticButton className="bg-fintech-primary text-fintech-bg px-8 py-4 font-bold rounded-sm hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-shadow">
                                OPEN TERMINAL
                            </MagneticButton>
                            <button className="flex items-center gap-2 text-white font-medium group">
                                View Market Data 
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats Strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-24 border-t border-white/10 pt-12">
                        {[
                            { label: 'Daily Volume', val: '$42B+' },
                            { label: 'Latency', val: '< 1ms' },
                            { label: 'Uptime', val: '99.999%' },
                            { label: 'Encryption', val: 'PQ-4096' }
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-3xl font-display font-bold text-white mb-1">{stat.val}</div>
                                <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Exchange Depth Section */}
                <section id="exchange" className="py-32 px-8 bg-fintech-surface/30 border-y border-white/5 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                            <div>
                                <h2 className="text-4xl font-display font-bold mb-4">Market Depth</h2>
                                <p className="text-gray-400 max-w-md">Real-time aggregated liquidity across 140 global exchanges.</p>
                            </div>
                            <div className="flex items-center gap-2 text-fintech-primary font-mono text-sm">
                                <span className="w-2 h-2 bg-fintech-primary rounded-full animate-pulse"></span>
                                LIVE FEED
                            </div>
                        </div>

                        {/* Fake Order Book UI */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                             <div className="bg-[#050C16] border border-white/10 rounded-sm p-6 font-mono text-sm">
                                <div className="flex justify-between text-gray-500 mb-4 border-b border-white/5 pb-2">
                                    <span>PRICE (USD)</span>
                                    <span>AMOUNT (BTC)</span>
                                    <span>TOTAL</span>
                                </div>
                                {[...Array(6)].map((_, i) => (
                                    <div key={`sell-${i}`} className="flex justify-between py-1.5 hover:bg-white/5 cursor-crosshair">
                                        <span className="text-red-400">64,2{(30 - i * 5).toString().padStart(2, '0')}.50</span>
                                        <span className="text-gray-300">0.{(i * 3 + 12)}42</span>
                                        <span className="text-gray-500">$12,420</span>
                                    </div>
                                ))}
                                <div className="py-3 text-center text-xl font-bold text-white border-y border-white/10 my-2">
                                    64,205.00 USD
                                </div>
                                {[...Array(6)].map((_, i) => (
                                    <div key={`buy-${i}`} className="flex justify-between py-1.5 hover:bg-white/5 cursor-crosshair">
                                        <span className="text-green-400">64,1{(95 - i * 5).toString().padStart(2, '0')}.50</span>
                                        <span className="text-gray-300">0.{(i * 4 + 11)}15</span>
                                        <span className="text-gray-500">$11,850</span>
                                    </div>
                                ))}
                             </div>
                             
                             <div className="flex flex-col gap-6">
                                <div className="bg-fintech-surface border border-white/10 p-6 rounded-sm">
                                    <TrendingUp className="text-fintech-primary mb-4" size={32} />
                                    <h3 className="text-xl font-bold mb-2">Predictive Execution</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">AI-driven order routing ensuring best price execution across fragmented liquidity pools.</p>
                                </div>
                                <div className="bg-fintech-surface border border-white/10 p-6 rounded-sm">
                                    <Server className="text-fintech-secondary mb-4" size={32} />
                                    <h3 className="text-xl font-bold mb-2">Colocation Services</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">Direct fiber connections to major exchange hubs in NY, London, and Tokyo.</p>
                                </div>
                             </div>
                        </div>
                    </div>
                </section>

                {/* Institutional Section */}
                <section id="institutional" className="py-32 px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                         <h2 className="text-4xl font-display font-bold mb-6">Institutional Grade Security</h2>
                         <p className="text-gray-400 max-w-2xl mx-auto">Custody solutions built for sovereigns, hedge funds, and banking infrastructure.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Cold Storage', icon: <Lock size={24} />, desc: 'Air-gapped hardware security modules distributed globally.' },
                            { title: 'Multi-Sig', icon: <Shield size={24} />, desc: 'M-of-N consensus required for all significant fund movements.' },
                            { title: 'Compliance', icon: <Globe size={24} />, desc: 'Automated KYC/AML and real-time transaction monitoring.' }
                        ].map((item, i) => (
                            <div key={i} className="group border border-white/10 hover:border-fintech-primary/50 p-8 transition-colors">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-fintech-primary mb-6 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    
                    <footer className="mt-32 border-t border-white/10 pt-12 flex justify-between items-center text-gray-500 text-sm">
                        <span>© 2025 Quantum Ledger Systems</span>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white">Privacy</a>
                            <a href="#" className="hover:text-white">Legal</a>
                            <a href="#" className="hover:text-white">Status</a>
                        </div>
                    </footer>
                </section>
            </main>
        </div>
    </div>
  );
};