import React, { useRef, useEffect, useState } from 'react';
import { Particle, GuardianConfig } from '../types';

interface OrbitalCanvasProps {
  config: GuardianConfig;
  className?: string;
}

export const OrbitalCanvas: React.FC<OrbitalCanvasProps> = ({ config, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  const initParticles = (width: number, height: number) => {
    const particles: Particle[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) * 0.45;

    for (let i = 0; i < config.particleCount; i++) {
      const type = config.nodeTypes[Math.floor(Math.random() * config.nodeTypes.length)];
      const size = config.nodeSizeRange[0] + Math.random() * (config.nodeSizeRange[1] - config.nodeSizeRange[0]);
      
      // Orbital Setup
      const ring = Math.floor(Math.random() * 5) + 1;
      const radius = (maxRadius / 5) * ring + (Math.random() - 0.5) * 40;
      const angle = Math.random() * Math.PI * 2;
      
      // Float Setup
      const x = Math.random() * width;
      const y = Math.random() * height;
      const vx = (Math.random() - 0.5) * 0.5;
      const vy = (Math.random() - 0.5) * 0.5;

      particles.push({
        id: i,
        x, y,
        angle,
        radius,
        speed: (0.002 / ring) * (Math.random() > 0.5 ? 1 : -1),
        vx, vy,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        size,
        color: Math.random() > 0.7 
          ? config.accentColor 
          : (Math.random() > 0.5 ? config.secondaryColor : config.primaryColor),
        type,
      });
    }
    particlesRef.current = particles;
  };

  const drawShape = (ctx: CanvasRenderingContext2D, p: Particle) => {
    ctx.fillStyle = p.color;
    ctx.strokeStyle = p.color;
    
    if (p.type === 'hex') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle_deg = 60 * i;
        const angle_rad = Math.PI / 180 * angle_deg;
        const px = p.x + p.size * Math.cos(angle_rad);
        const py = p.y + p.size * Math.sin(angle_rad);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (p.type === 'square') {
      ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size * 1.5, p.size * 1.5);
    } else if (p.type === 'ring') {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.stroke();
    } else { // Circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);
    
    timeRef.current += 0.01;
    const particles = particlesRef.current;

    // Physics Update
    particles.forEach(p => {
      if (config.physics === 'orbital') {
        p.angle += p.speed;
        p.x = centerX + Math.cos(p.angle) * p.radius;
        p.y = centerY + Math.sin(p.angle) * p.radius;
      } else if (config.physics === 'flow') {
        p.x += 1; 
        if (p.x > width) p.x = 0;
        // Sine wave movement
        p.y = p.baseY + Math.sin(p.x * 0.005 + p.phase + timeRef.current) * 50;
      } else if (config.physics === 'float') {
        p.x += p.vx;
        p.y += p.vy;
        
        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
    });

    // Draw Connections
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx*dx + dy*dy;
        const thresholdSq = config.connectionThreshold * config.connectionThreshold;

        if (distSq < thresholdSq) {
            const opacity = 1 - (distSq / thresholdSq);
            ctx.strokeStyle = `${config.primaryColor}${Math.floor(opacity * 50).toString(16).padStart(2, '0')}`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }
      }
    }

    // Draw Nodes
    particles.forEach(p => drawShape(ctx, p));

    animationFrameRef.current = requestAnimationFrame(render);
  };

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = clientWidth * dpr;
        canvasRef.current.height = clientHeight * dpr;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.scale(dpr, dpr);
        canvasRef.current.style.width = `${clientWidth}px`;
        canvasRef.current.style.height = `${clientHeight}px`;
        initParticles(clientWidth, clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [config]);

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="block" />
    </div>
  );
};