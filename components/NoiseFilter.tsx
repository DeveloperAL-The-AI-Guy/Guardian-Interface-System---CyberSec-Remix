import React from 'react';

export const NoiseFilter: React.FC = () => (
    <>
        <svg className="hidden">
            <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            </filter>
        </svg>
        <div 
            className="pointer-events-none fixed inset-0 opacity-[0.05] z-0 mix-blend-overlay"
            style={{ filter: 'url(#noise)' }}
        />
        {/* Scanlines */}
        <div 
            className="pointer-events-none fixed inset-0 z-0 mix-blend-overlay"
            style={{ 
                background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.2) 3px)'
            }}
        />
    </>
);
