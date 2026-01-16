import React, { useState, useEffect } from 'react';

interface TaskbarProps {
  onStartClick?: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({ onStartClick }) => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '40px',
            backgroundColor: 'var(--taskbar-bg)',
            borderTop: '2px solid white',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
            boxShadow: '0 -1px 2px rgba(0,0,0,0.2)',
            zIndex: 1000
        }}>
            <button 
                onClick={onStartClick}
                style={{ 
                    marginRight: 'auto', 
                    fontWeight: 'bold',
                    padding: '4px 8px',
                    boxShadow: '2px 2px 0px black, -2px -2px 0px white' // retro bevel
                }}
            >
                START
            </button>
            <div style={{ 
                border: '1px solid gray', 
                padding: '2px 6px',
                backgroundColor: '#fff',
                fontSize: '0.9rem'
            }}>
                {currentTime.toLocaleTimeString()}
            </div>
        </div>
    );
};
