
import React, { useState } from 'react';

interface LoginProps {
    onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('Harneet ');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            width: '100vw',
            backgroundColor: '#008080', // Classic Teal background for login
            fontFamily: '"Pixelify Sans", "MS Sans Serif", sans-serif'
        }}>
            <div style={{
                width: '350px',
                backgroundColor: '#c0c0c0',
                border: '2px outset #fff',
                boxShadow: '2px 2px 10px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Title Bar */}
                <div style={{
                    backgroundColor: '#000080',
                    color: 'white',
                    padding: '2px 4px',
                    fontWeight: 'bold',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span>Welcome to Portfolio</span>
                    <button style={{
                        width: '16px',
                        height: '14px',
                        backgroundColor: '#c0c0c0',
                        border: '1px outset #fff',
                        fontSize: '10px',
                        lineHeight: '10px',
                        cursor: 'pointer'
                    }}>X</button>
                </div>

                {/* Content */}
                <div style={{ padding: '20px', display: 'flex', gap: '15px' }}>
                    {/* Key Icon Area */}
                    <div style={{
                        fontSize: '40px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        paddingTop: '10px'
                    }}>
                        🔑
                    </div>

                    {/* Form */}
                    <div style={{ flex: 1 }}>
                        <div style={{ marginBottom: '15px', fontSize: '14px' }}>
                            Type a user name and password to log on to this portfolio.
                        </div>

                        <form onSubmit={handleLogin}>
                            <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                                <label style={{ width: '70px', fontSize: '12px' }}>User name:</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    style={{ flex: 1, border: '2px inset #fff', padding: '2px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <label style={{ width: '70px', fontSize: '12px' }}>Password:</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{ flex: 1, border: '2px inset #fff', padding: '2px' }}
                                />
                            </div>
                        </form>
                    </div>
                </div>

                {/* Buttons */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '8px',
                    padding: '0 20px 20px 20px'
                }}>
                    <button
                        onClick={handleLogin}
                        style={{
                            width: '70px',
                            border: '2px outset #fff',
                            backgroundColor: '#c0c0c0',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            borderRight: '2px solid #404040',
                            borderBottom: '2px solid #404040'
                        }}
                    >
                        OK
                    </button>
                    <button
                        onClick={() => { setUsername(''); setPassword(''); }}
                        style={{
                            width: '70px',
                            border: '2px outset #fff',
                            backgroundColor: '#c0c0c0',
                            cursor: 'pointer',
                            borderRight: '2px solid #404040',
                            borderBottom: '2px solid #404040'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};
