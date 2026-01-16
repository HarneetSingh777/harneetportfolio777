import React from 'react';

export const WhyIBuiltThis: React.FC = () => {
    const sectionStyle: React.CSSProperties = {
        marginBottom: '20px',
    };

    const headingStyle: React.CSSProperties = {
        color: '#000080',
        fontSize: '16px',
        fontWeight: 'bold',
        marginBottom: '8px',
        borderBottom: '1px solid #808080',
        paddingBottom: '2px',
    };

    const pStyle: React.CSSProperties = {
        margin: 0,
        lineHeight: '1.5',
        fontSize: '14px',
    };

    return (
        <div style={{ padding: '15px' }}>
            <div style={sectionStyle}>
                <h3 style={headingStyle}>Why Retro?</h3>
                <p style={pStyle}>
                    Digital spaces used to feel more personal and adventurous. This design is a nod to that era of discovery—simple, functional, yet full of character. It stands out in a sea of identical minimalistic portfolios.
                </p>
            </div>

            <div style={sectionStyle}>
                <h3 style={headingStyle}>Why Interactive?</h3>
                <p style={pStyle}>
                    Static pages often fail to show what a developer can actually <i>do</i>. This OS simulation demonstrates my ability to manage complex state, handle drag-and-drop interactions, and build cohesive component systems—all while being fun to use.
                </p>
            </div>

            <div style={sectionStyle}>
                <h3 style={headingStyle}>What I Care About</h3>
                <p style={pStyle}>
                    I believe software should be reliable, accessible, and occasionally delightful. I care deeply about the user experience, clean code architecture, and adding that extra bit of polish that turns a tool into a craft.
                </p>
            </div>
        </div>
    );
};
