import { GuardianConfig } from './types';

export const CYBER_CONFIG: GuardianConfig = {
  physics: 'orbital',
  primaryColor: '#39FF88', // Terminal Green
  secondaryColor: '#FF2D2D', // Alert Red
  accentColor: '#2D6BFF', // Data Blue
  backgroundColor: '#05080A',
  particleCount: 50,
  connectionThreshold: 150,
  nodeSizeRange: [3, 6],
  nodeTypes: ['hex', 'square'],
};

export const FINTECH_CONFIG: GuardianConfig = {
  physics: 'flow',
  primaryColor: '#FFD700', // Gold
  secondaryColor: '#4A90E2', // Blue
  accentColor: '#FFFFFF', // White
  backgroundColor: '#0A192F', // Navy
  particleCount: 80,
  connectionThreshold: 100,
  nodeSizeRange: [2, 4],
  nodeTypes: ['circle'],
};

export const BIO_CONFIG: GuardianConfig = {
  physics: 'float',
  primaryColor: '#00E5FF', // Cyan
  secondaryColor: '#FF4081', // Pink
  accentColor: '#333333', // Dark Grey
  backgroundColor: '#F8FAFC', // White
  particleCount: 40,
  connectionThreshold: 200,
  nodeSizeRange: [4, 12],
  nodeTypes: ['ring', 'circle'],
};

export const NAVIGATION_LINKS = [
  { label: 'PROTOCOL', href: '#protocol' },
  { label: 'NODES', href: '#nodes' },
  { label: 'INTELLIGENCE', href: '#intel' },
  { label: 'DEPLOY', href: '#deploy' },
];

export const METRICS = [
  { label: 'THREATS BLOCKED', value: '99.9%', sub: 'Real-time' },
  { label: 'ACTIVE NODES', value: '4,021', sub: 'Global' },
  { label: 'LATENCY', value: '12ms', sub: 'Edge' },
];