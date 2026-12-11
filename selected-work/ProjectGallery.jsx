function ProjectCover({ project }) {
  let content;

  switch (project.id) {
    case 'course-helper':
      content = (
        <div className="project-course-art" aria-hidden="true">
          <img src={project.image} alt="" width="640" height="640" loading="lazy" />
          <div className="project-calendar">
            <b>Course schedule</b>
            <div className="project-calendar-grid">
              <span>Mon</span><span>Wed</span><span>Fri</span>
              <i /><i /><i /><i /><i /><i />
            </div>
          </div>
        </div>
      );
      break;
    case 'noted':
      content = (
        <div className="project-transcript" aria-hidden="true">
          <div className="project-transcript-header">
            <b>Live transcript</b>
            <span className="project-audio-bars"><i /><i /><i /><i /><i /></span>
          </div>
          <span className="project-cover-meta">00:18 <span>Speaker 1</span></span>
          <p>Model complexity can be pretty much anything.</p>
        </div>
      );
      break;
    case 'wayframe':
      content = (
        <div className="project-route-panel">
          <div className="project-route-header"><b>San Francisco</b><span>22.1 km</span></div>
          <div className="project-route-map">
            <img src={project.image} alt={project.alt} loading="lazy" />
          </div>
          <small>© OpenStreetMap contributors · OSRM</small>
        </div>
      );
      break;
    case 'leetlab':
      content = (
        <div className="project-editor" aria-hidden="true">
          <div className="project-editor-header"><b>Product of Array Except Self</b><span>Python</span></div>
          <code><span>def</span> productExceptSelf(self, nums):</code>
          <div className="project-editor-result"><b>Accepted</b><span>240 / 240 test cases</span></div>
        </div>
      );
      break;
    case 'x-agent':
      content = (
        <div className="project-feedback" aria-hidden="true">
          <span>Reply drafts</span>
          <span>Reviewed edits</span>
          <span>Voice profile <small>Versioned</small></span>
        </div>
      );
      break;
    case 'crutch':
      content = (
        <div className="project-stabilizer">
          <img className="project-stabilizer-render" src={project.image} alt={project.alt} width="680" height="620" loading="lazy" />
          <div className="project-stabilizer-steps" aria-hidden="true">
            <span>Tilt detected</span>
            <b>Support legs deploy</b>
          </div>
        </div>
      );
      break;
    default:
      return null;
  }

  return <div className={`project-cover project-cover--${project.id}`}>{content}</div>;
}

export default function ProjectGallery({ items }) {
  return (
    <div className="project-gallery">
      {items.map(project => {
        const action = project.action ?? 'View source';

        return (
          <article className="project-tile" key={project.id}>
            <ProjectCover project={project} />
            <div className="project-tile-body">
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-highlight">{project.highlight}</p>
              <ul className="project-stack" aria-label="Technologies">
                {project.stack.map(technology => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="project-tile-actions">
                <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${action} for ${project.title}`}>
                  {action}
                  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12 12 4M5 4h7v7" />
                  </svg>
                </a>
                {project.prototypePhoto && (
                  <a className="project-link project-photo-link" href={project.prototypePhoto} target="_blank" rel="noopener noreferrer" aria-label={`Prototype photo of ${project.title}`}>
                    Prototype photo
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
