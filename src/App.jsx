import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LiquidEther from './LiquidEther';
import StaggeredMenu from './StaggeredMenu';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'Projects', ariaLabel: 'View projects', link: '/projects' },
  { label: 'About', ariaLabel: 'About Rishabh Pandey', link: '/about' },
  { label: 'GitHub', ariaLabel: 'Open GitHub profile', link: 'https://github.com/SunTzv' },
  { label: 'Contact', ariaLabel: 'Get in touch via email', link: 'mailto:suntzu@ncrypt.net.in' }
];

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/SunTzv' },
  { label: 'Instagram', link: 'https://instagram.com/im.rishabh_ofc' },
  { label: 'Email', link: 'mailto:suntzu@ncrypt.net.in' }
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen w-full bg-[#050505] text-white">
        <div className="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true">
          <LiquidEther
            colors={["#0e7490", "#2dd4bf", "#ccfbf1"]}
            mouseForce={15}
            cursorSize={65}
            persistence={0.75}
            autoDemo={true}
            autoSpeed={1.5}
            autoIntensity={2.2}
            intensity={0.9}
            viscosity={0.36}
            bounceEdges
          />
        </div>

        <ScrollToTop />

        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#fff"
          openMenuButtonColor="#fff"
          changeMenuColorOnOpen={true}
          colors={[]}
          accentColor="#2dd4bf"
          isFixed={true}
          onMenuOpen={() => console.log('Menu opened')}
          onMenuClose={() => console.log('Menu closed')}
        />

        <main className="site-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
