
import React from 'react';

export const Resume: React.FC = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            backgroundColor: '#525659', // PDF viewer background color
            color: '#000',
            fontFamily: 'sans-serif'
        }}>
            {/* Header / Toolbar */}
            <div style={{
                backgroundColor: '#333',
                color: '#fff',
                padding: '10px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                zIndex: 10
            }}>
                <div style={{ fontWeight: 'bold' }}>My Resume.pdf</div>
                <a
                    href="/resume.pdf"
                    download="Harneet_Resume.pdf"
                    style={{
                        backgroundColor: '#fff',
                        color: '#333',
                        padding: '6px 12px',
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer'
                    }}
                >
                    <span>⬇</span> Download
                </a>
            </div>

            {/* Scrollable Container */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '40px 20px',
                display: 'flex',
                justifyContent: 'center'
            }}>
                {/* The "Paper" */}
                <div style={{
                    backgroundColor: '#fff',
                    width: '100%',
                    maxWidth: '800px',
                    minHeight: '1000px', // Simulate roughly A4 height
                    padding: '40px 50px',
                    boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                    boxSizing: 'border-box'
                }}>
                    <h1 style={{
                        textAlign: 'center',
                        borderBottom: '2px solid #333',
                        paddingBottom: '10px',
                        marginBottom: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        Harneet Singh
                    </h1>

                    <section style={{ marginBottom: '30px' }}>
                        <h3 style={{
                            borderBottom: '1px solid #ccc',
                            paddingBottom: '5px',
                            marginBottom: '15px',
                            color: '#000080',
                            textTransform: 'uppercase',
                            fontSize: '16px'
                        }}>Summary</h3>
                        <p style={{ lineHeight: '1.6', color: '#444' }}>
                            MCA student at CHRIST University. Python developer with expertise in both general and AI-powered web apps. Strong background in project management and leadership.
                        </p>
                    </section>

                    <section style={{ marginBottom: '30px' }}>
                        <h3 style={{
                            borderBottom: '1px solid #ccc',
                            paddingBottom: '5px',
                            marginBottom: '15px',
                            color: '#000080',
                            textTransform: 'uppercase',
                            fontSize: '16px'
                        }}>Professional Experience</h3>

                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                <strong>Video Editing Intern</strong>
                                <span style={{ color: '#666', fontSize: '14px' }}>Apr 2025 – July 2025</span>
                            </div>
                            <div style={{ fontStyle: 'italic', marginBottom: '8px', color: '#555' }}>EDBros</div>
                            <ul style={{ paddingLeft: '20px', lineHeight: '1.5', color: '#444' }}>
                                <li>Assisted in editing social media videos (reels, shorts) and long-form content.</li>
                                <li>Collaborated with team to brainstorm creative concepts.</li>
                                <li>Adapted editing styles to suit different clients and platforms.</li>
                                <li>Maintained organized workflow and ensured timely delivery.</li>
                            </ul>
                        </div>
                    </section>

                    <section style={{ marginBottom: '30px' }}>
                        <h3 style={{
                            borderBottom: '1px solid #ccc',
                            paddingBottom: '5px',
                            marginBottom: '15px',
                            color: '#000080',
                            textTransform: 'uppercase',
                            fontSize: '16px'
                        }}>Education</h3>

                        <div style={{ marginBottom: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                                <span>Master in Computer Application</span>
                                <span>2024 - Present</span>
                            </div>
                            <div>CHRIST University</div>
                        </div>

                        <div style={{ marginBottom: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                                <span>Bachelor in Computer Application</span>
                                <span>2021 - 2024</span>
                            </div>
                            <div>GURU GOBIND SINGH INDRAPRASTHA UNIVERSITY</div>
                            <div style={{ color: '#666', fontSize: '14px' }}>CGPA: 8.4</div>
                        </div>
                    </section>

                    <section style={{ marginBottom: '30px' }}>
                        <h3 style={{
                            borderBottom: '1px solid #ccc',
                            paddingBottom: '5px',
                            marginBottom: '15px',
                            color: '#000080',
                            textTransform: 'uppercase',
                            fontSize: '16px'
                        }}>Skills</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {['Python', 'Web Development', 'AI Integration', 'Project Management', 'UI/UX Design', 'Time Management'].map(skill => (
                                <span key={skill} style={{
                                    backgroundColor: '#f0f0f0',
                                    border: '1px solid #ccc',
                                    padding: '5px 10px',
                                    borderRadius: '4px',
                                    fontSize: '14px',
                                    color: '#333'
                                }}>{skill}</span>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
