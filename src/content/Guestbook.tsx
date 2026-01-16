
import React, { useState, useEffect } from 'react';

interface Entry {
    name: string;
    message: string;
    timestamp: string;
}

export const Guestbook: React.FC = () => {
    const [entries, setEntries] = useState<Entry[]>([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const saved = localStorage.getItem('retro-guestbook');
        if (saved) {
            try {
                setEntries(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load guestbook", e);
            }
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !message.trim()) return;

        const newEntry: Entry = {
            name: name.trim(),
            message: message.trim(),
            timestamp: new Date().toLocaleString()
        };

        const updatedEntries = [newEntry, ...entries];
        setEntries(updatedEntries);
        localStorage.setItem('retro-guestbook', JSON.stringify(updatedEntries));

        setName('');
        setMessage('');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            backgroundColor: '#c0c0c0', // Windows 95 gray
            padding: '10px',
            boxSizing: 'border-box',
            fontFamily: 'sans-serif'
        }}>
            {/* Header */}
            <div style={{
                textAlign: 'center',
                marginBottom: '15px',
                borderBottom: '2px solid #808080',
                paddingBottom: '5px'
            }}>
                <h2 style={{ margin: 0, fontSize: '18px' }}>📝 Guestbook</h2>
                <span style={{ fontSize: '12px' }}>Leave a mark on my retro web!</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{
                marginBottom: '20px',
                border: '2px groove #fff',
                padding: '10px',
                backgroundColor: '#d3d3d3'
            }}>
                <div style={{ marginBottom: '8px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <label style={{ width: '60px', fontWeight: 'bold', fontSize: '14px' }}>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        style={{
                            flex: 1,
                            padding: '4px',
                            border: '2px inset #fff',
                            backgroundColor: '#fff',
                            fontFamily: 'sans-serif'
                        }}
                    />
                </div>
                <div style={{ marginBottom: '8px', display: 'flex', gap: '10px', alignItems: 'start' }}>
                    <label style={{ width: '60px', fontWeight: 'bold', fontSize: '14px' }}>Msg:</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write something nice..."
                        rows={3}
                        style={{
                            flex: 1,
                            padding: '4px',
                            border: '2px inset #fff',
                            backgroundColor: '#fff',
                            fontFamily: 'sans-serif',
                            resize: 'none'
                        }}
                    />
                </div>
                <div style={{ textAlign: 'right' }}>
                    <button
                        type="submit"
                        disabled={!name.trim() || !message.trim()}
                        style={{
                            padding: '4px 12px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            border: '2px outset #fff',
                            backgroundColor: '#c0c0c0'
                        }}
                    >
                        Sign Guestbook
                    </button>
                </div>
            </form>

            {/* Entries List */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                border: '2px inset #fff',
                backgroundColor: '#fff',
                padding: '5px'
            }}>
                {entries.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#888', marginTop: '20px', fontSize: '14px' }}>
                        No messages yet. Be the first!
                    </div>
                ) : (
                    entries.map((entry, i) => (
                        <div key={i} style={{
                            borderBottom: '1px dashed #ccc',
                            padding: '8px 4px',
                            backgroundColor: i % 2 === 0 ? '#f9f9f9' : '#fff'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                <strong style={{ color: '#000080' }}>{entry.name}</strong>
                                <span style={{ fontSize: '11px', color: '#666' }}>{entry.timestamp}</span>
                            </div>
                            <div style={{ wordBreak: 'break-word', fontSize: '14px' }}>
                                {entry.message}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
