import React from "react";
import "./project.css";

const Project = () => {
  const projects = [
    { id: 1, title: "LinguaLeap", desc: "A MERN-based language learning platform.", link: "https://your-lingualeap-link.com" },
    { id: 2, title: "Smart Traffic System", desc: "AI-powered traffic control system using image detection.", link: "https://your-traffic-system-link.com" },
    { id: 3, title: "AmazonClone", desc: "A React based completely functional e-commerce website.", link: "https://your-india-leadership-link.com" },
    { id: 5, title: "Alphabet Learning App", desc: "Interactive Java applet for children to learn alphabets.", link: "https://your-alphabet-app-link.com" },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-heading">My Projects</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <div className="card-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Project;
