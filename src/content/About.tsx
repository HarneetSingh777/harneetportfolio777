import React from 'react';
import avatarImage from '../assets/avatar.png';

export const About: React.FC = () => {
  const cardStyle: React.CSSProperties = {
    backgroundColor: '#fff',
    border: '2px solid #808080',
    borderRightColor: '#fff',
    borderBottomColor: '#fff',
    boxShadow: 'inset 1px 1px 0px #000, 1px 1px 0px #fff',
    padding: '15px',
    height: '100%',
    boxSizing: 'border-box'
  };

  const headerStyle: React.CSSProperties = {
    borderBottom: '2px solid gray',
    paddingBottom: '5px',
    marginBottom: '10px',
    marginTop: 0,
    fontSize: '1.1em',
    color: '#000080'
  };

  return (
    <div style={{
      padding: '20px',
      height: '100%',
      boxSizing: 'border-box',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    }}>
      {/* Avatar Section */}
      <div style={{
        width: '180px',
        height: '180px',
        backgroundColor: '#e0e0e0',
        borderRadius: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '3px solid #808080',
        boxShadow: '4px 4px 10px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        transform: 'rotate(-3deg)',
        marginBottom: '10px'
      }}>
        <img
          src={avatarImage}
          alt="Harneet's Avatar"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </div>

      {/* Bio Section */}
      <section style={{ ...cardStyle, width: '100%', textAlign: 'center' }}>
        <h3 style={{ ...headerStyle, textAlign: 'center', borderBottom: 'none' }}>Hello, I'm Harneet!</h3>
        <p style={{ margin: 0, lineHeight: '1.5' }}>
          MCA postgraduate student at CHRIST University. <br />
          I build practical, data-driven, and AI-powered web applications.
        </p>
      </section>

      {/* Specialization Section */}
      <section style={{ ...cardStyle, width: '100%' }}>
        <h3 style={headerStyle}>Specializing In</h3>
        <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
          <li><strong>Web Development:</strong> Python, React, Modern UI/UX</li>
          <li><strong>AI Integration:</strong> NLP, Data Visualization, Streamlit</li>
          <li><strong>Clean Design:</strong> User-centric and accessible interfaces</li>
        </ul>
      </section>
    </div>
  );
};

