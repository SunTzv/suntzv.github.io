import { useEffect, useRef, useState } from 'react';
import Folder from '@/components/Folder';
import { projects } from '@/data/projects';
import './pages.css';

const folderItems = projects.map(project => [
  { title: project.title, description: project.tagline }
]);

export default function Projects() {
  const [openFolder, setOpenFolder] = useState(null);
  const [openProject, setOpenProject] = useState(null);
  const closeButtonRef = useRef(null);
  const project = openProject == null ? null : projects[openProject];

  useEffect(() => {
    if (openProject == null) return undefined;

    const onKeyDown = event => {
      if (event.key === 'Escape') setOpenProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openProject]);

  return (
    <div className="page">
      <header className="page__head">
        <p className="page__kicker">// selected work</p>
        <h1 className="page__heading">Projects</h1>
        <p className="page__lede">Open a folder, then open the document inside.</p>
      </header>

      <div className="projects__shelf projects__shelf--full" role="list" aria-label="Project folders">
        {projects.map((item, index) => {
          const active = openFolder === index || openProject === index;
          return (
            <div className="projects__folder" role="listitem" key={item.id}>
              <Folder
                label={item.title}
                items={folderItems[index]}
                mode="flap"
                variant={active ? 'glass' : 'solid'}
                color={active ? '#2dd4bf' : '#0f766e'}
                paperColor="#eafffa"
                tabPosition="right"
                layout="stack"
                size={1}
                openOn="click"
                open={openFolder === index}
                closeOnOutsideClick={false}
                draggable={false}
                intro={false}
                bounce={0.45}
                theme="dark"
                onOpenChange={open => {
                  setOpenFolder(prev => (open ? index : prev === index ? null : prev));
                }}
                onItemClick={() => setOpenProject(index)}
              />
            </div>
          );
        })}
      </div>

      {project && (
        <div
          className="project-modal"
          role="presentation"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setOpenProject(null);
          }}
        >
          <article
            className="project-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-sheet-title"
          >
            <button
              ref={closeButtonRef}
              className="project-sheet__close"
              type="button"
              aria-label="Close project"
              onClick={() => setOpenProject(null)}
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="project-sheet__page">
              <div className="project-detail__meta">
                <span className="project-detail__number">{String(openProject + 1).padStart(2, '0')}</span>
                <span className="project-detail__group">{project.group}</span>
                <span className="project-detail__status">{project.status}</span>
              </div>

              <h2 id="project-sheet-title" className="project-detail__title">
                {project.title}
              </h2>
              <p className="project-detail__tagline">{project.tagline}</p>

              <div className="project-detail__copy">
                {project.description.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="project-detail__stack">
                <span className="project-detail__label">stack</span>
                <div className="project-detail__tags">
                  {project.stack.map(tech => (
                    <span className="project-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div className="project-detail__links">
                  {project.links.map(link => (
                    <a
                      className="project-link"
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
