import React from "react";
import "./projects.css";

export const Projects = ({ data }) => {
  return (
    <main className="projects-page">
      <div className="container">
        <header className="projects-heading">
          <h1>Projects</h1>
          <p>Research projects carried out at CRAIB, Sukkur IBA University.</p>
        </header>

        {(data || []).map((project) => (
          <article className="project-entry" id={project.id} key={project.id}>
            <img src={project.img} alt={project.imgAlt} />
            <div className="project-body">
              <p className="project-meta">
                {project.status}, {project.period}
              </p>
              <h2>{project.title}</h2>
              <p>{project.text}</p>

              <h3>Key results</h3>
              <ul>
                {project.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>

              <dl>
                <dt>Funding</dt>
                <dd>{project.funding}</dd>
                <dt>Models</dt>
                <dd>{project.models}</dd>
                <dt>Team</dt>
                <dd>
                  {project.team.map((member) => (
                    <div key={member.name}>
                      {member.name}, {member.role}
                    </div>
                  ))}
                </dd>
              </dl>

              <div className="project-links">
                {project.links.map((link, i) => (
                  <a
                    key={link.url}
                    href={link.url}
                    className={i === 0 ? "primary" : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};
