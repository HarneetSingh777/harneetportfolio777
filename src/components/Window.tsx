import React, { ReactNode } from 'react';
import { motion, useDragControls } from 'framer-motion';

interface WindowProps {
  id: string;
  title: string;
  children: ReactNode;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
}

export const Window: React.FC<WindowProps> = ({ id, title, children, zIndex, onClose, onFocus, x = 100, y = 100, width = "400px", height }) => {
  const dragControls = useDragControls();

  return (
    <motion.div
      drag
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      initial={{ x, y }}
      onMouseDown={onFocus}
      style={{
        position: 'absolute',
        width: width,
        height: height,
        minHeight: '200px',
        backgroundColor: '#c0c0c0',
        border: '2px solid white',
        borderRightColor: '#404040',
        borderBottomColor: '#404040',
        boxShadow: '1px 1px 0px black',
        display: 'flex',
        flexDirection: 'column',
        zIndex: zIndex
      }}
    >
      {/* Title Bar */}
      <div
        className="title-bar"
        onPointerDown={(e) => dragControls.start(e)}
        style={{
          background: zIndex >= 10 ? 'linear-gradient(90deg, #000080, #1084d0)' : '#808080',
          color: 'white',
          padding: '2px 4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'sans-serif',
          fontSize: '14px',
          fontWeight: 'bold',
          userSelect: 'none',
          cursor: 'default'
        }}
      >
        <span>{title}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          style={{
            backgroundColor: '#c0c0c0',
            color: 'black',
            border: '1px solid white',
            borderRightColor: '#404040',
            borderBottomColor: '#404040',
            width: '18px',
            height: '18px',
            lineHeight: '14px',
            fontSize: '12px',
            padding: 0,
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          X
        </button>
      </div>

      {/* Content Area */}
      <div
        style={{
          padding: '10px',
          flex: 1,
          backgroundColor: 'var(--window-bg)',
          color: 'var(--window-text)',
          overflow: 'auto',
          position: 'relative' // for absolute children if any
        }}>
        {children}
      </div>
    </motion.div>
  );
};
