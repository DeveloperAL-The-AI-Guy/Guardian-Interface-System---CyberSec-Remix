export interface Vector2 {
  x: number;
  y: number;
}

export type PhysicsMode = 'orbital' | 'flow' | 'float';

export interface Particle {
  id: number;
  x: number;           // Cartesian X
  y: number;           // Cartesian Y
  angle: number;       // For Orbital
  radius: number;      // For Orbital
  speed: number;       // Generic speed
  vx: number;          // Velocity X for Float
  vy: number;          // Velocity Y for Float
  baseY: number;       // For Flow (sine wave center)
  phase: number;       // For Flow (sine wave offset)
  size: number;        
  color: string;       
  type: 'hex' | 'circle' | 'square' | 'ring'; 
}

export interface GuardianConfig {
  physics: PhysicsMode;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  particleCount: number;
  connectionThreshold: number;
  nodeSizeRange: [number, number];
  nodeTypes: ('hex' | 'circle' | 'square' | 'ring')[];
}