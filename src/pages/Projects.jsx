import React, { useState } from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
// import API from '../Api'; // uncomment to load projects from the Django API instead

const initialProjects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'A personal portfolio website to showcase my projects and skills.',
    tech_stack: 'React, Django, CSS',
    github_link: 'https://github.com/dammyprolific',
    live_link: 'https://my-portfolio-iss2.onrender.com/',
  },
  {
    id: 2,
    title: 'E-commerce Website',
    description: 'An e-commerce platform built with React and Django.',
    tech_stack: 'React, Django, PostgreSQL',
    github_link: 'https://github.com/dammyprolific/e-commerce',
    live_link: 'https://shop-c9zj.onrender.com/',
  },
  {
    id: 3,
    title: 'Chatbox — ChatGPT-style App',
    description: 'A real-time chat application built with React and Django, where users interact with an AI-powered chatbot using the OpenAI API.',
    tech_stack: 'React, Django, OpenAI API',
    github_link: 'https://github.com/dammyprolific/chatbox',
    live_link: '',
  },
  {
    id: 4,
    title: 'Movie App',
    description: 'A movie discovery app built with React.',
    tech_stack: 'React, CSS',
    github_link: 'https://github.com/dammyprolific/movie-app',
    live_link: '',
  },
  {
    id: 5,
    title: 'Todo App',
    description: 'A todo list app built with React.',
    tech_stack: 'React, CSS',
    github_link: 'https://github.com/dammyprolific/todo-app',
    live_link: '',
  },
  {
    id: 6,
    title: 'Examination Question and Answer App',
    description: 'An app for managing examination questions and answers.',
    tech_stack: 'React, CSS',
    github_link: 'https://github.com/dammyprolific/exam-app',
    live_link: '',
  }
];

function Projects() {
  const [projects] = useState(initialProjects);

  // To load real project data (with images) from the Django backend instead
  // of the array above, uncomment this and remove initialProjects usage:
  //
  // const [projects, setProjects] = useState([]);
  // useEffect(() => {
  //   API.get('/projects/').then((res) => setProjects(res.data)).catch(console.error);
  // }, []);

  return (
    <section className="page">
      <p className="eyebrow">projects</p>
      <h1 className="section-title">Things I've built</h1>
      <p className="section-sub">
        A selection of projects spanning the full stack. Replace these with your real repos and live
        links, or wire this page up to the <code>/api/projects/</code> endpoint to manage them from the
        Django admin.
      </p>

      <div className="grid grid-2">
        {projects.map((proj) => (
          <div key={proj.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '1.15rem' }}>{proj.title}</h2>
            <p style={{ color: 'var(--text-muted)', flex: 1 }}>{proj.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0 16px' }}>
              {proj.tech_stack.split(',').map((t) => (
                <span className="tag" key={t.trim()}>{t.trim()}</span>
              ))}
            </div>
            <div className="btn-row">
              <a href={proj.github_link} target="_blank" rel="noopener noreferrer" className="btn">
                <FiGithub /> Code
              </a>
              {proj.live_link && (
                <a href={proj.live_link} target="_blank" rel="noopener noreferrer" className="btn">
                  <FiExternalLink /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
