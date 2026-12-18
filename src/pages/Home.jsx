import { Link } from 'react-router-dom';
import TechText from '@/components/TechText';
import './pages.css';

const actions = [
  { label: 'Projects', to: '/projects', marker: '01' },
  { label: 'About', to: '/about', marker: '02' },
  { label: 'GitHub', href: 'https://github.com/SunTzv', marker: '03', external: true },
  { label: 'Email', href: 'mailto:suntzu@ncrypt.net.in', marker: '04', external: true }
];

export default function Home() {
  return (
    <div className="home">
      <h1 className="sr-only">Rishabh Pandey — SunTzv</h1>

      <div className="home__names" aria-hidden="true">
        <div className="home__name home__name--full">
          <TechText
            text="Rishabh Pandey"
            fontFamily="'Inter Variable', Inter, system-ui, sans-serif"
            fontWeight={600}
            fontSize={128}
            reveal="letter"
            dashLength={2}
            dashGap={2}
            specks={18}
            intro="type"
            introDuration={0.9}
            clickKick
            guides={false}
            labels={false}
            selection={false}
            letterSpacing={-0.035}
            accentColor="#2dd4bf"
            color="#f0fffc"
          />
        </div>
        <div className="home__name home__name--handle">
          <TechText
            text="SunTzv"
            fontFamily="'Silkscreen', monospace"
            fontWeight={400}
            fontSize={92}
            reveal="letter"
            dashLength={2}
            dashGap={2}
            specks={12}
            intro="type"
            introDuration={0.7}
            clickKick
            guides={false}
            labels={false}
            selection={false}
            letterSpacing={0.02}
            accentColor="#ccfbf1"
            color="#9ff5e7"
          />
        </div>
      </div>

      <nav className="home__actions" aria-label="Primary">
        {actions.map(action =>
          action.to ? (
            <Link className="home-link" key={action.label} to={action.to}>
              <span className="home-link__marker">{action.marker}</span>
              <span>{action.label}</span>
            </Link>
          ) : (
            <a
              className="home-link"
              key={action.label}
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noreferrer' : undefined}
            >
              <span className="home-link__marker">{action.marker}</span>
              <span>{action.label}</span>
              {action.external && <span className="home-link__arrow">↗</span>}
            </a>
          )
        )}
      </nav>
    </div>
  );
}
