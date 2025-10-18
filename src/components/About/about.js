// about.js
import React from 'react';
import './about.css';
import { FaDownload, FaGraduationCap, FaCode } from 'react-icons/fa';
import profileImg from '../../assets/sdl.png';
 import cvPdf from '../../assets/Samuel Demilew Cv .pdf'; // Uncomment if using direct import

const About = () => {
  const handleDownloadCV = () => {
    // Assuming the CV is in the public folder
    // Relative path from public folder
    // If the CV is in the src/assets folder, you might need to import it directly
     

    
    // Create temporary link
    const link = document.createElement('a');
    link.href = cvPdf;
    link.download = 'Samuel_Demilew_CV.pdf'; // The filename for download
    
    // Append to body and trigger click
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
  };

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2>About Me</h2>
          
          <div className="about-card">
            <div className="about-text">
              <h3>Computer Science Graduate & Full Stack Developer</h3>
              <p>
                Motivated Computer Science graduate from Admas University with a CGPA of 3.64. 
                Experienced in full-stack development using modern technologies like React, Node.js, 
                and PHP. Passionate about creating accessible and inclusive tech solutions.
              </p>

              <div className="about-details">
                <div className="detail-item">
                  <FaGraduationCap className="detail-icon" />
                  <div>
                    <h4>Education</h4>
                    <p>B.Sc. in Computer Science</p>
                    <p>Admas University (2013-2017 E.C)</p>
                  </div>
                </div>

                <div className="detail-item">
                  <FaCode className="detail-icon" />
                  <div>
                    <h4>Technical Skills</h4>
                    <p>HTML/CSS, JavaScript, React, Node.js, PHP, MySQL</p>
                    <p>Network & Server Configuration</p>
                  </div>
                </div>
              </div>

              <button className="download-btn" onClick={handleDownloadCV}>
                <FaDownload className="download-icon" />
                Download CV
              </button>
            </div>

            <div className="about-image">
              <img src={profileImg} alt="Samuel Demilew" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;