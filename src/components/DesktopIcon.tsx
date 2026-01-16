import React from 'react';
import { motion } from 'framer-motion';

interface DesktopIconProps {
  label: string;
  icon?: string; // emoji or image url
  x?: number;
  y?: number;
  onClick?: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ label, icon = '📁', x = 0, y = 0, onClick }) => {
  return (
    <motion.div
        drag
        dragMomentum={false}
        initial={{ x, y }}
        onTap={onClick}
        style={{
            position: 'absolute',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'pointer',
            width: '80px',
            color: 'black'
        }}
    >
        <div style={{ fontSize: '2rem', marginBottom: '4px' }}>
            {icon}
        </div>
        <span style={{ 
            backgroundColor: 'rgba(255,255,255,0.5)', 
            padding: '2px 4px', 
            borderRadius: '4px',
            textAlign: 'center',
            fontSize: '0.9rem'
        }}>
            {label}
        </span>
    </motion.div>
  );
};
