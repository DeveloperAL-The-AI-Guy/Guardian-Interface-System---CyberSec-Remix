import React from 'react';
import { OrbitalCanvas } from './OrbitalCanvas';
import { MagneticButton } from './MagneticButton';
import { GlitchText } from './GlitchText';
import { SystemMetrics } from './SystemMetrics';
import { NoiseFilter } from './NoiseFilter';
import { NAVIGATION_LINKS, CYBER_CONFIG } from '../constants';
import { ShieldCheck, Terminal, Activity, Lock } from 'lucide-react';

export const CyberSecPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-guardian-void text-white selection:bg-guardian-primary selection:text-guardian-void overflow-hidden">
        {/* BACKGROUND */}
        <div className="fixed inset-0 bg-gradient-to-b from-guardian-void via-[#0a0f14] to-guardian-void z-0" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#05080A_90%)] z-10 pointer-events-none" />

        <NoiseFilter />
        <OrbitalCanvas config={CYBER_CONFIG} className="z-20 opacity-60" />

        {/* UI CONTENT */}
        <div className="relative z-30 flex flex-col min-h-screen">
            <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
                <nav className="glass-panel rounded-full px-6 py-3 flex items-center gap-8">
                    <div className="flex items-center gap-2 text-guardian-primary font-mono text-sm font-bold tracking-widest">
                        <ShieldCheck size={18} />
                        <span>GUARDIAN</span>
                    </div>
                    <ul className="hidden md:flex items-center gap-6">
                        {NAVIGATION_LINKS.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="font-mono text-xs text-gray-400 hover:text-guardian-accent transition-colors tracking-widest">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <MagneticButton className="bg-white/5 hover:bg-guardian-primary hover:text-black border border-white/10 rounded-full px-5 py-1.5 transition-colors duration-300">
                        <span className="font-mono text-xs font-bold tracking-wider">INIT_SYSTEM</span>
                    </MagneticButton>
                </nav>
            </header>

            <main className="flex-grow flex flex-col relative">
                {/* Hero / Protocol Section */}
                <section id="protocol" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative pt-20">
                    <div className="absolute top-1/4 left-10 hidden lg:flex flex-col gap-2 font-mono text-[10px] text-guardian-accent/50">
                        <span>SYS.ROOT.ACCESS: GRANTED</span>
                        <span>ENCRYPTION: AES-256-GCM</span>
                    </div>
                    <div className="absolute bottom-1/4 right-10 hidden lg:flex flex-col gap-2 font-mono text-[10px] text-guardian-secondary/50 text-right">
                        <span>THREAT_LEVEL: ZERO</span>
                        <span>PORT: 443 [SECURE]</span>
                    </div>

                    <div className="space-y-6 max-w-5xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-guardian-primary/30 rounded-full bg-guardian-primary/5 mb-4">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-guardian-primary opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-guardian-primary"></span>
                            </span>
                            <span className="font-mono text-[10px] text-guardian-primary tracking-widest">SYSTEM ONLINE v1.0</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-[0.9] text-white">
                            <GlitchText text="GUARDIAN" delay={200} />
                            <br />
                            <GlitchText text="INTERFACE" delay={600} />
                        </h1>

                        <p className="max-w-xl mx-auto font-sans text-gray-400 text-lg md:text-xl leading-relaxed mt-8 opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards]">
                            The post-framework architecture for high-trust environments. 
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 opacity-0 animate-[fadeIn_1s_ease-out_1.4s_forwards]">
                            <MagneticButton strength={0.6} className="group relative px-8 py-4 bg-guardian-primary text-black font-display font-bold text-lg rounded-full overflow-hidden">
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <span className="relative z-10 flex items-center gap-2">
                                    INITIALIZE PROTOCOL <Terminal size={18} />
                                </span>
                            </MagneticButton>
                        </div>
                    </div>
                </section>

                {/* Nodes / Metrics Section */}
                <section id="nodes" className="relative py-32 border-t border-white/5 bg-black/20 backdrop-blur-sm">
                   <SystemMetrics />
                </section>

                {/* Intelligence / Features Section */}
                <section id="intel" className="py-32 px-4 relative">
                   <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: 'Anti-Fragile', icon: <ShieldCheck size={32} className="text-guardian-primary"/>, desc: 'Immune to bit-rot. Designed for 2035 browser standards.' },
                            { title: 'Zero Latency', icon: <Activity size={32} className="text-guardian-secondary"/>, desc: 'Direct composite-layer manipulation. 60fps on mobile.' },
                            { title: 'Cryptographic', icon: <Lock size={32} className="text-guardian-accent"/>, desc: 'Built-in authentications patterns for high-trust markets.' }
                        ].map((card, i) => (
                            <div key={i} className="glass-panel p-8 rounded-3xl hover:border-guardian-primary/50 transition-colors group">
                                <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300 ease-spring">
                                    {card.icon}
                                </div>
                                <h3 className="text-2xl font-display font-bold mb-3">{card.title}</h3>
                                <p className="text-gray-400 font-sans leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                   </div>
                </section>
            </main>

            {/* Deploy / Footer Section */}
            <footer id="deploy" className="py-12 px-6 border-t border-white/5 bg-black text-center relative z-40">
                <div className="flex flex-col items-center gap-4">
                     <div className="flex items-center gap-2 text-gray-500 font-mono text-xs font-bold tracking-widest">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        ALL SYSTEMS OPERATIONAL
                    </div>
                    <p className="font-mono text-[10px] text-gray-700">
                        GUARDIAN SYSTEM v1.0 // REMIX A: CYBER-SEC
                    </p>
                </div>
            </footer>
        </div>
    </div>
  );
};