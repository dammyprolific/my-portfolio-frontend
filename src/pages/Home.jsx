import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import profilePic from '../assets/profile.jpg';
import './home.css';

const roles = [
  'Python Developer',
  'Frontend Developer — React',
  'Backend Developer — Django',
  'Full-Stack Developer',
  'Full-Stack Engineer',
];

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: roles,
      typeSpeed: 40,
      backSpeed: 25,
      backDelay: 1200,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="page hero">
      <div className="editor-window">
        <div className="editor-window-bar">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
          <span className="editor-window-title">Home</span>
        </div>

        <div className="editor-window-body">
          {/* <div className="editor-gutter" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div> */}

          <div className="editor-content">
            <img src={profilePic} alt="Portrait of Adeyemi Damilare Tomisin" className="hero-photo" />
            <h1>Damilare Tomisin Adeyemi </h1>

            <p className="code-comment">Welcome to my Portfolio</p>
            {/* <h1 className="hero-name">
              <span className="code-keyword">const</span> developer <span className="code-punct">=</span>{' '}
              <span className="code-string">"Damilare"</span>
              <span className="code-punct">;</span>
            </h1> */}

            <p className="hero-role">
              <span className="code-keyword"></span>
              <span ref={typedRef} className="typed-text" />
            </p>

            <p className="hero-desc">
              I build fast, reliable web products end-to-end — clean React interfaces backed by
              solid Django APIs.Working with teams anywhere.
            </p>

            <div className="btn-row">
              <a href="/projects" className="btn btn-primary">
                View my work <FiArrowRight />
              </a>
              <a
                href="/resume/damilare-cv.pdf"
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                Download résumé <FiDownload />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
