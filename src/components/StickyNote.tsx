import React from 'react';
import { motion } from 'framer-motion';

interface StickyNoteProps {
    children: React.ReactNode;
    x?: number;
    y?: number;
    rotate?: number;
}

export const StickyNote: React.FC<StickyNoteProps> = ({ children, x = 0, y = 0, rotate = 0 }) => {
    return (
        <motion.div
            drag
            initial={{ x, y, rotate }}
            whileDrag={{ scale: 1.1, zIndex: 1000, rotate: 0 }}
            dragMomentum={false}
            style={{
                position: 'absolute',
                backgroundColor: '#fff740',
                color: '#000',
                padding: '20px',
                width: '200px',
                minHeight: '200px',
                boxShadow: '3px 3px 10px rgba(0,0,0,0.2)',
                fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif',
                fontSize: '18px',
                lineHeight: '1.4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                zIndex: 5,
                cursor: 'grab'
            }}
        >
            {children}
        </motion.div>
    );
};
