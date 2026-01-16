import React, { ReactNode } from 'react';

interface DesktopProps {
  children?: ReactNode;
  background?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
}

export const Desktop: React.FC<DesktopProps> = ({
  children,
  background,
  backgroundSize = 'auto',
  backgroundPosition = 'top left'
}) => {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: background || 'var(--bg-color)',
        backgroundSize,
        backgroundPosition,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {children}
    </div>
  );
};
