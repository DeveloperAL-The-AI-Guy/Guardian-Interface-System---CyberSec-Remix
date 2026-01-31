import React from 'react';
import { OrbitalCanvas } from './OrbitalCanvas';
import { MagneticButton } from './MagneticButton';
import { BIO_CONFIG } from '../constants';
import { Dna, Activity, Zap, Search, ArrowRight, Mail } from 'lucide-react';

export const BioTechPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-bio-bg text-gray-900 selection:bg-bio-primary selection:text-white overflow-hidden">
        {/* Soft Mesh Gradient */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,_#E0F7FA_0%,_#F8FAFC_60%)] z-0" />
        
        <OrbitalCanvas config={BIO_CONFIG} className="z-10 opacity-40" />

        <div className="relative z-20 flex flex-col min-h-screen">
             <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-8 backdrop-blur-sm bg-white/50 border-b border-gray-100">
                <div className="flex items-center gap-2 text-gray-800">
                    <Activity className="text-bio-secondary" />
                    <span className="font-display font-bold text-xl tracking-tight">NEURA_LINK</span>
                </div>
                <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-bio-secondary transition-colors">
                        <Search size={18} />
                    </button>
                    <a href="#contact" className="bg-gray-900 text-white px-6 py-2 rounded-full font-medium text-sm hover:bg-bio-secondary transition-colors flex items-center">
                        Patient Portal
                    </a>
                </div>
            </header>

            <main className="flex-grow w-full pt-32">
                <section className="flex flex-col justify-center items-center text-center px-4 min-h-[80vh]">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-8 border border-gray-100 animate-float">
                        <span className="w-2 h-2 rounded-full bg-bio-primary"></span>
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Sequence Complete</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-display font-light text-gray-900 mb-6 tracking-tight">
                        Organic <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-bio-primary to-bio-secondary">Computation</span>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-12">
                        Bridging the gap between biological intelligence and silicon efficiency. 
                        The next generation of neural interfaces is here.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
                        {[
                            { title: 'DNA Storage', icon: <Dna className="text-bio-primary mb-4" size={32} />, txt: 'Petabytes of data in a single gram.' },
                            { title: 'Neural Lace', icon: <Activity className="text-bio-secondary mb-4" size={32} />, txt: 'Non-invasive cortical connection.' },
                            { title: 'Bio-Synthesis', icon: <Zap className="text-purple-500 mb-4" size={32} />, txt: 'Self-repairing hardware nodes.' }
                        ].map((card, i) => (
                            <div key={i} className="glass-panel-light p-8 rounded-3xl text-left hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
                                {card.icon}
                                <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                                <p className="text-sm text-gray-500">{card.txt}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="py-24 bg-white/50 backdrop-blur-md">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-3xl font-display font-bold mb-8">Clinical Trials In Progress</h2>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                             <div className="p-6 bg-white rounded-2xl shadow-sm flex-1 text-left">
                                <div className="text-xs font-bold text-bio-primary uppercase tracking-wider mb-2">Phase 2</div>
                                <div className="font-bold text-xl mb-1">Visual Cortex</div>
                                <div className="text-gray-400 text-sm">Restoring high-fidelity sight.</div>
                             </div>
                             <div className="p-6 bg-white rounded-2xl shadow-sm flex-1 text-left">
                                <div className="text-xs font-bold text-bio-secondary uppercase tracking-wider mb-2">Phase 1</div>
                                <div className="font-bold text-xl mb-1">Motor Control</div>
                                <div className="text-gray-400 text-sm">Spinal bridge reconnection.</div>
                             </div>
                        </div>
                    </div>
                </section>

                <footer id="contact" className="bg-gray-50 py-20 px-6 mt-12 border-t border-gray-100">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-display font-bold mb-6">Join the Waitlist</h2>
                        <p className="text-gray-500 mb-8">Secure your place in the next evolution of humanity.</p>
                        
                        <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto mb-12">
                            <input type="email" placeholder="email@address.com" className="px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-bio-primary flex-grow" />
                            <button className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold hover:bg-bio-secondary transition-colors">
                                Apply
                            </button>
                        </div>
                        
                        <div className="flex justify-center gap-8 text-gray-400 text-sm">
                            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
                            <a href="#" className="hover:text-gray-900">Terms of Service</a>
                            <a href="#" className="hover:text-gray-900">Contact Research</a>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    </div>
  );
};