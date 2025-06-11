// works.js
import React from 'react';
import './project.css';
import adi from '../../assets/adi.png';
import carw from '../../assets/carw.png';
import carw1 from '../../assets/carw1.png';

const Project = () => {  // Changed to PascalCase
  const projects = [
    {
      title: "Online Examination System",
  
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      images: [adi],
     
    },
    {
      title: "Car Sales Platform",
  tech: ["React.js", "Node.js", "MySQL"],
      images: [carw, carw1],
    }
];

  return (
<section id="works" className="works-section" style={{ scrollMarginTop: '80px' }}>
  <h2>My Projects</h2>

  {projects.map((project, index) => (
    <div className="project-card" key={index}>
      <div className="project-images">
        {project.images.map((img, i) => (
          <img 
            src={img} 
            alt={`${project.title} screenshot ${i + 1}`} 
            key={i} 
            className="project-image"
          />
        ))}
      </div>

      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {project.tech.length > 0 && (
          <div className="tech-stack">
            {project.tech.map((tech, i) => (
              <span key={i} className="tech-item">{tech}</span>
            ))}
          </div>
        )}

        {project.skills && (
          <div className="skill-bars">
            {project.skills.map((skill, i) => (
              <div className="skill" key={i}>
                <span className="skill-name">{skill.name}</span>
                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: skill.percent }}
                    role="progressbar"
                    aria-valuenow={parseInt(skill.percent)}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {project.stats && <p className="stats">{project.stats}</p>}
      </div>
    </div>
  ))}
</section>
  );
};

export default Project;  // Fixed export name