import React, { useState, useEffect } from 'react';

export const Counter: React.FC = () => {
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
        // Generate a consistent but unique namespace for this portfolio execution
        // Ideally this would be a fixed string for the user's real site.
        const namespace = 'retro-portfolio-demo-user';
        const key = 'visits';

        fetch(`https://api.countapi.xyz/hit/${namespace}/${key}`)
            .then(res => res.json())
            .then(data => setCount(data.value))
            .catch(err => {
                console.error("Counter API failed", err);
                // Fallback to local storage or simplified random start if API fails
                const localCount = Number(localStorage.getItem('page_visits') || 1337);
                const newCount = localCount + 1;
                localStorage.setItem('page_visits', String(newCount));
                setCount(newCount);
            });
    }, []);

    const formatCount = (num: number) => {
        return num.toString().padStart(6, '0');
    };

    return (
        <div style={{
            position: 'absolute',
            bottom: '60px', /* Above taskbar */
            right: '20px',
            backgroundColor: '#2b2b2b', /* Darker gray background */
            border: '2px solid #fff', /* Standard retro outer bevel */
            borderRightColor: '#404040',
            borderBottomColor: '#404040',
            padding: '4px',
            fontFamily: '"Courier New", Courier, monospace',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '1px 1px 0px #000', /* Shadow for depth */
            userSelect: 'none'
        }}>
            <div style={{
                color: '#ffccdd', /* Matching the pink theme */
                fontSize: '10px',
                marginBottom: '4px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 'bold',
                textShadow: '1px 1px 0 #000'
            }}>
                Visitor Count
            </div>
            <div style={{
                display: 'flex',
                gap: '2px',
                backgroundColor: '#000', /* Deep black for contrast */
                padding: '4px',
                border: '2px inset #808080', /* Inset look for the screen */
                borderRadius: '2px'
            }}>
                {count !== null ? formatCount(count).split('').map((digit, i) => (
                    <div key={i} style={{
                        color: '#ffffff', /* White LED */
                        fontSize: '18px',
                        fontWeight: 'bold',
                        padding: '2px 4px',
                        fontFamily: '"Pixelify Sans", monospace', /* Use the pixel font if available */
                        textShadow: '0 0 5px #ffffff, 0 0 10px #ffffff', /* WHITE NEON GLOW */
                        backgroundColor: '#101010', /* Dark gray background */
                    }}>
                        {digit}
                    </div>
                )) : <div style={{ color: '#ffffff', textShadow: '0 0 5px #ffffff' }}>Loading...</div>}
            </div>
        </div>
    );
};
