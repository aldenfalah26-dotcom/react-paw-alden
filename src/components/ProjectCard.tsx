import { useState } from 'react'
import type { Project } from '../types'
import Button from './Button'

// Mendefinisikan tipe props untuk satu kartu proyek
interface ProjectCardProps {
  project: Project
}

// Komponen kartu proyek yang reusable dengan fitur tampil/sembunyikan detail
function ProjectCard({ project }: ProjectCardProps) {
  // State lokal tiap kartu agar buka/tutup detail satu kartu tidak memengaruhi kartu lain
  const [showDetail, setShowDetail] = useState(false)

  const handleToggleDetail = () => {
    setShowDetail((prev) => !prev)
  }

  return (
    <article className="project-card">
      <div>
        <span className="project-badge">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        {/* Conditional Rendering: detail teknologi hanya muncul saat showDetail bernilai true */}
        {showDetail && (
          <div className="project-detail-box">
            <p>{project.detail}</p>
            <ul className="tech-tags" aria-label={`Teknologi pada ${project.title}`}>
              {project.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="project-actions">
        <Button variant="secondary" size="sm" onClick={handleToggleDetail}>
          {showDetail ? 'Sembunyikan Detail' : 'Lihat Detail'}
        </Button>

        {project.demoUrl && (
          <a
            className="button button-sm"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka Demo
          </a>
        )}

        {project.repoUrl && (
          <a
            className="button button-outline button-sm"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard