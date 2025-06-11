import React from 'react';
import './skills.css';
import { DiHtml5, DiCss3, DiJavascript, DiReact, DiNodejs, DiBootstrap, DiPhp, DiMysql } from 'react-icons/di';

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: <DiHtml5 size="3rem" />, level: 90 },
    { name: 'CSS3', icon: <DiCss3 size="3rem" />, level: 90 },
    { name: 'JavaScript', icon: <DiJavascript size="3rem" />, level: 85 },
    { name: 'React JS', icon: <DiReact size="3rem" />, level: 75 },
    { name: 'Node JS', icon: <DiNodejs size="3rem" />, level: 80 },
    { name: 'Bootstrap', icon: <DiBootstrap size="3rem" />, level: 75 },
    { name: 'PHP', icon: <DiPhp size="3rem" />, level: 90 },
    { name: 'MySQL', icon: <DiMysql size="3rem" />, level: 95 },
    { name: 'Mongo Db', icon: <DiMysql size="3rem" />, level: 80 },
    { name: 'PostgreSql', icon: <DiMysql size="3rem" />, level: 80 },

  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Technical Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">
              {skill.icon}
              <h3>{skill.name}</h3>
            </div>
            <div className="skill-level">
              <div 
                className="skill-progress" 
                style={{ width: `${skill.level}%` }}
              ></div>
              <span className="skill-percent">{skill.level}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;