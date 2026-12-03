import { useEffect, useState } from 'react'
import './ProjectFan.css'
import ProjectModal from './ProjectModal.jsx'
import ProjectPreview from './ProjectPreview.jsx'

/**
 * Project cards laid out staggered, two to a row (positions are all in CSS).
 * Hovering a card lifts it; clicking it opens it in ProjectModal. On phones
 * the cards stack in a column.
 */
export default function ProjectFan({ projects }) {
  const [selected, setSelected] = useState(null)

  // Search results can open a project too (see search/openResult.js).
  useEffect(() => {
    function onOpenProject(event) {
      const project = projects.find((p) => p.id === event.detail.id)
      if (project) setSelected(project)
    }
    window.addEventListener('portfolio:open-project', onOpenProject)
    return () => window.removeEventListener('portfolio:open-project', onOpenProject)
  }, [projects])

  return (
    <div className="fan breakout dot-grid">
      <ul className="fan__list" role="list">
        {projects.map((project) => {
          return (
            <li
              key={project.id}
              // is-selected keeps the opened card raised behind its popup.
              className={`fan__item allow-motion${selected?.id === project.id ? ' is-selected' : ''}`}
            >
              <button
                type="button"
                className={`fan__card fan__card--${project.theme} allow-motion`}
                aria-haspopup="dialog"
                onClick={() => setSelected(project)}
              >
                <span className="fan__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="fan__title">{project.title}</span>
                {project.tags?.length > 0 && (
                  <span className="fan__tags">
                    {project.tags.map((tag, t) => (
                      <span key={tag} className={`chip${t === 0 ? ' chip--accent' : ''}`}>
                        {tag}
                      </span>
                    ))}
                  </span>
                )}
                <ProjectPreview
                  src={project.images?.[0]}
                  alt={`Screenshot of ${project.title}`}
                  className="fan__preview"
                />
              </button>
            </li>
          )
        })}
      </ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
