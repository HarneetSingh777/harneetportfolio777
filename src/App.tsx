import React, { useState } from 'react'
import { Desktop } from './components/Desktop'
import { Taskbar } from './components/Taskbar'
import { DesktopIcon } from './components/DesktopIcon'
import { Window } from './components/Window'
import { About } from './content/About'
import { Projects } from './content/Projects'
import { MusicPlayer } from './content/MusicPlayer'
import { Links } from './content/Links'
import { Counter } from './components/Counter'
import { PaintApp } from './content/PaintApp'
import { Resume } from './content/Resume'
import { Guestbook } from './content/Guestbook'
import { Login } from './components/Login'
import { StickyNote } from './components/StickyNote'

import { useKonamiCode } from './hooks/useKonamiCode'
import { SecretMessage } from './content/SecretMessage'
import { WhyIBuiltThis } from './content/WhyIBuiltThis'

import { CinematicIntro } from './components/CinematicIntro'
import backgroundImage from './assets/wmremove-transformed.jpeg'

interface WindowState {
  id: string;
  title: string;
  content: React.ReactNode;
  zIndex: number;
  width?: number | string;
  height?: number | string;
}

function App() {
  const [windows, setWindows] = useState<WindowState[]>([{
    id: 'about',
    title: 'About Me',
    content: <About />,
    zIndex: 1,
    width: '800px',
    height: '500px'
  }]);
  const [nextZIndex, setNextZIndex] = useState(2);
  const [konamiActive, setKonamiActive] = useState(false);

  const openWindow = (id: string, title: string, content: React.ReactNode, width?: number | string, height?: number | string) => {
    if (windows.find(w => w.id === id)) {
      focusWindow(id);
      return;
    }
    setWindows([...windows, { id, title, content, zIndex: nextZIndex, width, height }]);
    setNextZIndex(prev => prev + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  const focusWindow = (id: string) => {
    const win = windows.find(w => w.id === id);
    if (win && win.zIndex === nextZIndex - 1) return;

    setWindows(windows.map(w =>
      w.id === id ? { ...w, zIndex: nextZIndex } : w
    ));
    setNextZIndex(prev => prev + 1);
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

  useKonamiCode(() => {
    if (!konamiActive) {
      setKonamiActive(true);
      document.body.classList.add('konami-mode');
      openWindow('secret-message', 'SYSTEM UNLOCKED', <SecretMessage />, '400px', '300px');
      // Optional: Play a sound here
    } else {
      setKonamiActive(false);
      document.body.classList.remove('konami-mode');
      closeWindow('secret-message');
    }
  });

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowIntro(true);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  if (showIntro) {
    return <CinematicIntro onComplete={() => setShowIntro(false)} />;
  }

  if (showIntro) {
    return <CinematicIntro onComplete={() => setShowIntro(false)} />;
  }

  return (

    <div style={{ animation: 'fadeIn 2s ease-in-out' }}>
      <Desktop background={konamiActive ? "#000000" : `url(${backgroundImage})`} backgroundSize="cover" backgroundPosition="center">
        <DesktopIcon
          label="About Me"
          icon="👩‍💻"
          x={20}
          y={20}
          onClick={() => openWindow('about', 'About Me', <About />, '800px', '500px')}
        />
        <DesktopIcon
          label="Projects"
          icon="📁"
          x={20}
          y={120}
          onClick={() => openWindow('projects', 'Projects', <Projects />)}
        />
        <DesktopIcon
          label="Music"
          icon="🎵"
          x={20}
          y={220}
          onClick={() => openWindow('music', 'Music Player', <MusicPlayer />)}
        />
        <DesktopIcon
          label="Links"
          icon="🔗"
          x={20}
          y={320}
          onClick={() => openWindow('links', 'My Links', <Links />)}
        />
        <DesktopIcon
          label="Paint"
          icon="🎨"
          x={20}
          y={420}
          onClick={() => openWindow('paint', 'Untitled - Paint', <PaintApp />, '620px', '520px')}
        />
        <DesktopIcon
          label="Resume"
          icon="📄"
          x={20}
          y={520}
          onClick={() => openWindow('resume', 'My Resume', <Resume />, '700px', '800px')}
        />
        <DesktopIcon
          label="Guestbook"
          icon="📝" // Using memo/pen icon
          x={20}
          y={620}
          onClick={() => openWindow('guestbook', 'Guestbook', <Guestbook />, '450px', '600px')}
        />
        <DesktopIcon
          label="My Story"
          icon="📖"
          x={120}
          y={20}
          onClick={() => openWindow('whystory', 'Why I Built This', <WhyIBuiltThis />, '450px', '400px')}
        />

        <StickyNote x={1000} y={50} rotate={-5}>
          Currently learning: Three.js
        </StickyNote>

        <StickyNote x={1050} y={300} rotate={3}>
          Open to work
        </StickyNote>

        <StickyNote x={950} y={550} rotate={-2}>
          Last updated: Jan 2026
        </StickyNote>

        {windows.map((w, index) => (
          <Window
            key={w.id}
            id={w.id}
            title={w.title}
            zIndex={w.zIndex}
            onClose={() => closeWindow(w.id)}
            onFocus={() => focusWindow(w.id)}
            x={150 + (index * 30)}
            y={100 + (index * 30)}
            width={w.width}
            height={w.height}
          >
            {w.content}
          </Window>
        ))}

        <Counter />
        <Taskbar onStartClick={() => {
          setIsLoggedIn(false);
          setShowIntro(false);
        }} />

        {/* Global Keyframe for fadeIn */}
        <style>{`
            @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
            }
        `}</style>
      </Desktop>
    </div>
  )
}

export default App
