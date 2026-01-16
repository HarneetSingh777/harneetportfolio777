import React from 'react';

export const Links: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '10px' }}>
      <p style={{ textAlign: 'center', margin: '0 0 10px 0' }}>Connect with me!</p>

      <a
        href="https://www.linkedin.com/in/harneet-singh-a43a61349/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'black',
          padding: '10px',
          border: '2px solid white',
          borderRightColor: 'gray',
          borderBottomColor: 'gray',
          backgroundColor: '#e0e0e0',
          boxShadow: '1px 1px 0px black'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>💼</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 'bold' }}>LinkedIn</span>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>Harneet Singh</span>
        </div>
      </a>

      <a
        href="https://github.com/HarneetSingh777"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'black',
          padding: '10px',
          border: '2px solid white',
          borderRightColor: 'gray',
          borderBottomColor: 'gray',
          backgroundColor: '#e0e0e0',
          boxShadow: '1px 1px 0px black'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>👨‍💻</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 'bold' }}>GitHub</span>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>HarneetSingh777</span>
        </div>
      </a>

      <a
        href="mailto:harneet.chandhyoke@gmail.com"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'black',
          padding: '10px',
          border: '2px solid white',
          borderRightColor: 'gray',
          borderBottomColor: 'gray',
          backgroundColor: '#e0e0e0',
          boxShadow: '1px 1px 0px black'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>📧</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 'bold' }}>Email</span>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>harneet.chandhyoke@gmail.com</span>
        </div>
      </a>

      <a
        href="tel:+919818740935"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'black',
          padding: '10px',
          border: '2px solid white',
          borderRightColor: 'gray',
          borderBottomColor: 'gray',
          backgroundColor: '#e0e0e0',
          boxShadow: '1px 1px 0px black'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>📞</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 'bold' }}>Phone</span>
          <span style={{ fontSize: '0.8rem', color: '#555' }}>+91 9818740935</span>
        </div>
      </a>
    </div>
  );
};
