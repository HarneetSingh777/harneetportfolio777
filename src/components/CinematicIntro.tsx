import React, { useEffect, useState } from 'react';
import rocketImage from '../assets/pixel_rocket-removebg-preview.png';

interface CinematicIntroProps {
    onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
    const [animationState, setAnimationState] = useState<'idle' | 'igniting' | 'launching' | 'complete'>('idle');
    const [textVisible, setTextVisible] = useState(false);

    useEffect(() => {
        // 1. Show text
        const timer1 = setTimeout(() => setTextVisible(true), 500);

        // 2. Hide text and start ignition (shake)
        const timer2 = setTimeout(() => {
            setTextVisible(false);
            setAnimationState('igniting');
        }, 3000);

        // 3. Launch rocket
        const timer3 = setTimeout(() => {
            setAnimationState('launching');
        }, 4500);

        // 4. Complete transition
        const timer4 = setTimeout(() => {
            setAnimationState('complete');
            onComplete();
        }, 6000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
            clearTimeout(timer4);
        };
    }, [onComplete]);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'black',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            overflow: 'hidden',
        }}>
            {/* Star Field Background */}
            <div className="stars-container" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: animationState === 'launching' ? 'linear-gradient(to bottom, #000 0%, #0b0b2b 100%)' : '#000',
                transition: 'background 2s ease'
            }}>
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="star"
                        style={{
                            position: 'absolute',
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 3 + 1}px`,
                            height: `${Math.random() * 3 + 1}px`,
                            backgroundColor: 'white',
                            opacity: Math.random(),
                            animation: animationState === 'launching'
                                ? `star-scroll 0.5s linear infinite`
                                : 'none',
                            animationDelay: `${Math.random()}s`
                        }}
                    />
                ))}
            </div>

            {/* Intro Text */}
            <div style={{
                position: 'absolute',
                top: '20%',
                width: '100%',
                textAlign: 'center',
                color: 'white',
                fontFamily: '"Pixelify Sans", "MS Sans Serif", sans-serif',
                fontSize: '2rem',
                opacity: textVisible ? 1 : 0,
                transition: 'opacity 1s ease-in-out',
                zIndex: 20
            }}>
                Welcome to my World!
            </div>

            {/* Rocket */}
            <div style={{
                position: 'absolute',
                bottom: animationState === 'launching' ? '120%' : '10%',
                left: '50%',
                transform: `translateX(-50%) ${animationState === 'igniting' ? 'translate(1px, 1px) rotate(0deg)' : ''}`,
                transition: animationState === 'launching' ? 'bottom 1.5s ease-in' : 'none',
                animation: animationState === 'igniting' ? 'rocket-shake 0.1s infinite' : 'none',
                zIndex: 10
            }}>
                <img
                    src={rocketImage}
                    alt="Rocket"
                    style={{
                        width: '128px',
                        height: '128px',
                        imageRendering: 'pixelated'
                    }}
                />
                {/* Flame/Smoke Particles */}
                {(animationState === 'igniting' || animationState === 'launching') && (
                    <div style={{
                        position: 'absolute',
                        bottom: '-20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '20px',
                        height: '40px',
                        background: 'linear-gradient(to bottom, #ff0000, #ff8800, transparent)',
                        borderRadius: '50%',
                        filter: 'blur(2px)',
                        animation: 'flame-flicker 0.1s infinite alternate'
                    }} />
                )}
            </div>

            <style>{`
        @keyframes rocket-shake {
          0% { transform: translate(-50%, 0) rotate(0deg); }
          25% { transform: translate(-51%, 1px) rotate(-1deg); }
          50% { transform: translate(-50%, 2px) rotate(0deg); }
          75% { transform: translate(-49%, -1px) rotate(1deg); }
          100% { transform: translate(-50%, 0) rotate(0deg); }
        }
        @keyframes flame-flicker {
            from { height: 40px; width: 20px; opacity: 0.8; }
            to { height: 50px; width: 25px; opacity: 1; }
        }
        @keyframes star-scroll {
            from { transform: translateY(-10px); opacity: 0.5; }
            to { transform: translateY(800px); opacity: 1; }
        }
      `}</style>
        </div>
    );
};
