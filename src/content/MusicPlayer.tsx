import React, { useState } from 'react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div style={{ textAlign: 'center', backgroundColor: '#e0f0ff', padding: '10px', border: '2px solid white', boxShadow: 'inset 1px 1px 2px gray' }}>
      <div style={{ marginBottom: '10px', fontSize: '2rem' }}>🎵</div>
      <div style={{ padding: '5px', backgroundColor: 'black', color: '#00ff00', fontFamily: 'monospace', marginBottom: '10px' }}>
        Lofi Beats - Chill Wave
      </div>
      <div style={{ 
        height: '4px', 
        backgroundColor: 'gray', 
        margin: '10px 0', 
        position: 'relative' 
      }}>
        <div style={{ 
          width: '40%', 
          height: '100%', 
          backgroundColor: '#000080' 
        }} />
      </div>
      <div>
        <button onClick={() => setIsPlaying(!isPlaying)} style={{ width: '30px', margin: '0 2px' }}>
            {isPlaying ? '⏸' : '▶️'}
        </button>
        <button style={{ width: '30px', margin: '0 2px' }}>⏮</button>
        <button style={{ width: '30px', margin: '0 2px' }}>⏭</button>
      </div>
    </div>
  );
};
