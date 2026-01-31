import React, { useEffect, useState, useRef } from 'react';
import { METRICS } from '../constants';

const CountUp = ({ target, suffix = '' }: { target: string, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const numTarget = parseFloat(target.replace(/,/g, '').replace('%', ''));
    
    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const increment = numTarget / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= numTarget) {
                setCount(numTarget);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);
        return () => clearInterval(timer);
    }, [numTarget]);

    return <span>{Math.floor(count).toLocaleString()}{target.includes('%') ? '%' : ''}</span>;
}

export const SystemMetrics: React.FC = () => {
    return (
        <div className="flex flex-col md:flex-row justify-center gap-12 w-full max-w-5xl mx-auto py-24 relative z-10">
            {METRICS.map((metric, index) => (
                <div key={index} className="flex flex-col items-center group">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        {/* SVG Progress Ring */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="#1A1D21"
                                strokeWidth="2"
                                fill="transparent"
                            />
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="#39FF88"
                                strokeWidth="2"
                                fill="transparent"
                                strokeDasharray="440"
                                strokeDashoffset="440"
                                className="transition-all duration-[2000ms] ease-out group-hover:stroke-[3px]"
                                style={{ strokeDashoffset: 0, transitionDelay: `${index * 200}ms` }}
                            />
                        </svg>
                        
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-display font-bold text-guardian-primary tracking-tighter">
                                <CountUp target={metric.value} />
                            </span>
                            <span className="text-xs font-mono text-gray-500 mt-1 uppercase tracking-wider">
                                {metric.sub}
                            </span>
                        </div>
                    </div>
                    <span className="mt-4 font-mono text-sm text-guardian-accent tracking-widest uppercase">
                        {metric.label}
                    </span>
                </div>
            ))}
        </div>
    );
};
