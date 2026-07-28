import React from 'react';

const experiences = [
  {
    role: 'Software Engineer Teacher',
    company: 'CBL School',
    dates: 'August 2026 — Present',
    details: [
      'Developing web applications using React and Django',
      'Collaborating with cross-functional teams to define and implement new features',
      'Participating in code reviews and maintaining code quality',
      'Teaching students the fundamentals of backend and frontend development',
    ],
  },
  {
    role: 'Software Engineer || Innovation Manager',
    company: 'Fota church Office.',
    dates: 'June — July 2026    ',
    details: [
      'Leading development of innovative software solutions',
      'Mentoring junior developers and fostering a culture of continuous learning',
      'Collaborating with stakeholders to define project requirements and deliverables',
    ],
  },
  {
    role: 'Frontend Developer || backend Developer',
    company: 'Freelancer',
    dates: 'Jan 2025 — Present',
    details: [
      'Building responsive user interfaces with HTML, CSS, and JavaScript',
      'Optimizing applications for speed and scalability',
      'Working closely with designers to create intuitive user experiences',
    ],
  },
  {
    role: 'Intern',
    company: 'New Horizon Institute',
    dates: 'April 2023 — May 2025',
    details: [
      'Assisted in the development of internal tools using React',
      'Participated in team meetings and contributed to project planning',
      'Gained hands-on experience with version control systems like Git',
    ],
  },
];

const Experience = () => {
  return (
    <section className="page">
      <p className="eyebrow">experience</p>
      <h1 className="section-title">Where I've worked</h1>
      <p className="section-sub">A timeline of roles, most recent first.</p>

      <div className="timeline">
        {experiences.map((exp) => (
          <div className="timeline-item card" key={`${exp.role}-${exp.company}`}>
            <p className="timeline-dates">{exp.dates}</p>
            <h2 style={{ fontSize: '1.1rem', marginTop: 6 }}>
              {exp.role} · <span style={{ color: 'var(--text-muted)' }}>{exp.company}</span>
            </h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
              {exp.details.map((detail) => (
                <li key={detail}>— {detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
