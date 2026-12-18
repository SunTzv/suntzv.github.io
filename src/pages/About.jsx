import './pages.css';

const osHistory = [
  { year: '2021', text: 'Windows 11 beta testing → Windows 11' },
  { year: '2024', text: 'Windows 10' },
  { year: '2025', text: 'Tiny10 → Kali Linux (alongside Windows)' },
  { year: 'January 2026', text: 'Kali Linux' },
  { year: 'February 2026', text: 'Pop!_OS (1 month, alongside Windows)' },
  { year: 'March 2026', text: 'Arch Linux (2 hours) → Zorin OS (2 hours) → back to Kali Linux' },
  {
    year: 'June 2026',
    text: 'Retired the 13-year-old laptop. Moved to a 14-year-old one. Switched to Linux Mint.'
  },
  { year: 'June–November 2026', text: 'Linux Mint' },
  { year: 'November 2026–Present', text: 'Fedora KDE', current: true }
];

const vignettes = [
  {
    number: '01',
    kicker: '// chess',
    title: 'Chess',
    text: 'Chess started as a game, but gradually became something much more interesting — a constant exercise in patience, calculation, creativity, and occasionally making completely questionable sacrifices.'
  },
  {
    number: '02',
    kicker: '// music',
    title: 'Music',
    text: "Music became another part of my everyday life, whether it's finding something new to listen to, building playlists, or getting lost in a particular sound."
  },
  {
    number: '03',
    kicker: '// linux',
    title: 'Linux',
    text: 'What started as an interest in computers grew into a fascination with open-source software, customising my environment, breaking things, fixing them, and building little projects of my own.'
  }
];

export default function About() {
  return (
    <div className="page">
      <header className="page__head">
        <p className="page__kicker">// off the clock</p>
        <h1 className="page__heading">About</h1>
        <p className="page__lede">
          I&apos;ve always been drawn to things that let me explore, experiment, and figure out how they work.
        </p>
      </header>

      <div className="about-sheet">
        <div className="about-sheet__page">
          <div className="about-sheet__grid">
            <section className="about-notes" aria-label="Interests">
              <p className="about-note about-note--lead">
                These interests might seem unrelated, but they all share something I enjoy: the freedom to
                experiment, think differently, and make things my own.
              </p>

              <div className="about-vignettes">
                {vignettes.map(item => (
                  <article className="about-vignette" key={item.title}>
                    <span className="about-vignette__marker" aria-hidden="true">
                      {item.number}
                    </span>
                    <div>
                      <p className="about-vignette__kicker">{item.kicker}</p>
                      <h2 className="about-vignette__title">{item.title}</h2>
                      <p className="about-vignette__text">{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="about-log" aria-labelledby="about-os-title">
              <p className="about-log__kicker">// operating system history</p>
              <h2 id="about-os-title" className="about-log__title">
                A very normal upgrade path
              </h2>

              <ol className="os-list">
                {osHistory.map(item => (
                  <li className={`os-item${item.current ? ' os-item--current' : ''}`} key={item.year}>
                    <span className="os-item__dot" aria-hidden="true" />
                    <span className="os-item__year">{item.year}</span>
                    <span className="os-item__text">{item.text}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
