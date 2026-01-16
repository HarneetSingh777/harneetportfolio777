import React from 'react';

const projects = [
  {
    id: 1,
    name: 'AI Resume Analyzer',
    desc: 'Streamlit app using Google Gemini API to analyze resumes. Features PDF/Word extraction, data visualization with Plotly, and ReportLab reports.',
    icon: '📄',
    link: 'https://resume-analyzer77.streamlit.app/'
  },
  {
    id: 2,
    name: 'Personal Finance Dashboard',
    desc: 'Interactive web app for tracking expenses and budgeting using Python, Streamlit, Pandas, and Plotly. Includes predictive analytics.',
    icon: '💰'
  },
  {
    id: 3,
    name: 'Reddit Stock Sentiment',
    desc: 'Real-time Reddit sentiment analysis tool using PRAW and VADER NLP. Classifies sentiment as positive, neutral, or negative.',
    icon: '📈'
  }
];

export const Projects: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
      {projects.map(p => (
        <div key={p.id} style={{
          border: '1px solid gray',
          padding: '10px',
          backgroundColor: '#fff',
          textAlign: 'center',
          boxShadow: 'inset 1px 1px 0px black',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '2rem' }}>{p.icon}</div>
            <h3 style={{ margin: '5px 0', fontSize: '1rem' }}>{p.name}</h3>
            <p style={{ fontSize: '0.8rem', color: '#666' }}>{p.desc}</p>
          </div>
          {p.link && (
            <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ marginTop: '10px', display: 'inline-block', fontSize: '0.8rem' }}>View App</a>
          )}
        </div>
      ))}
    </div>
  );
};
