import React, { useRef, useState, useEffect } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number; // 0 to 1
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  className = '', 
  strength = 0.5,
  ...props 
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      
      // Calculate distance from center
      const dist = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      const hoverRadius = Math.max(rect.width, rect.height) * 1.5;

      if (dist < hoverRadius) {
        setIsHovered(true);
        // Magnetic pull math
        // Dampening the movement so it doesn't follow 1:1, creating a "heavy" magnetic feel
        const pull = strength * 20; 
        const moveX = (distanceX / hoverRadius) * pull;
        const moveY = (distanceY / hoverRadius) * pull;
        
        setPosition({ x: moveX, y: moveY });
      } else {
        setIsHovered(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      setPosition({ x: 0, y: 0 });
    };

    // Attach to window to track mouse relative to button even when slightly outside
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [strength]);

  return (
    <button
      ref={btnRef}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
      className={`relative inline-flex items-center justify-center cursor-pointer ${className}`}
      {...props}
    >
        {children}
    </button>
  );
};
