import React from 'react';

const About = () => {
  return (
    <section className="page">
      <p className="eyebrow">about</p>
      <h1 className="section-title">A bit about how I got here</h1>
      <p className="section-sub">
        The short version: curiosity turned into a career.
      </p>

      <div className="grid" style={{ gap: 24 }}>
        <div className="card">
          <p>
            Hi, I'm <strong>Adeyemi Damilare Tomisin</strong> — a full-stack developer passionate about
            turning ideas into scalable digital products. My journey into tech started with pure
            curiosity: I wanted to understand how the apps I used every day were built. That curiosity
            grew into late nights learning Python from an online course I didn't fully understand at the
            time — but it was a start.
          </p>
          <p>
            After my National Youth Service Corps year, I took the plunge and enrolled in a full-stack
            web development bootcamp. There, I sharpened my skills across both frontend and backend —
            learning to build seamless user experiences and robust server-side applications with tools
            like React, Django, and PyQt.
          </p>
          <p>
            Over the past two years I've built everything from movie apps to e-commerce platforms, and
            even a full-stack OpenAI-powered chatbot in the spirit of ChatGPT. Along the way I've worked
            with PostgreSQL, MySQL, and third-party APIs, constantly sharpening my ability to move from
            idea to a live, working product.
          </p>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem' }}>Mission &amp; goals</h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li>→ Build fintech and SaaS platforms that impact everyday lives.</li>
            <li>→ Collaborate with forward-thinking teams delivering solutions at global standards.</li>
            <li>→ Keep growing by mastering system design, cloud deployment, and real-time applications.</li>
            <li>→ Eventually lead engineering — mentoring, designing architecture, and driving innovation.</li>
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem' }}>Beyond code</h2>
          <p>
            When I'm not coding, you'll probably find me exploring new tech trends and design
            inspirations, sharing knowledge with other developers, or dreaming up creative solutions for
            everyday challenges. I believe every line of code I write should push me closer to solving
            problems that matter — and creating experiences people genuinely enjoy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
