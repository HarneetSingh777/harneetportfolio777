import React from 'react';

export const SecretMessage: React.FC = () => {
    return (
        <div style={{
            textAlign: 'center',
            padding: '20px',
            fontFamily: '"Courier New", Courier, monospace',
            color: '#00ff00',
            backgroundColor: '#000',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textShadow: '0 0 5px #00ff00'
        }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>SYSTEM UNLOCKED</h2>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.5' }}>
                Welcome to the hidden layer.
                <br />
                You found the secret!
                <br />
                <br />
                Have a great day! 🚀
            </p>
        </div>
    );
};
