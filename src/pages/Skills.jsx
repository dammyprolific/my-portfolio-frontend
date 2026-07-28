import React from 'react';

const skillGroups = [
  {
    label: 'Languages',
    items: ['JavaScript', 'Python', 'HTML', 'CSS','TypeScript'],
  },
  {
    label: 'Frameworks & libraries',
    items: ['React', 'Django', 'Django REST Framework', 'PyQt', 'Bootstrap', 'Tailwind CSS', 'Material UI'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'SQLite','neon.db'],
  },
  {
    label: 'Tools & integrations',
    items: ['Git', 'REST APIs', 'OpenAI API', 'Flutterwave', 'PayPal',
      'cloudinary','Gemini API','Render','Vercel','Netlify','Higgsfield',
      'Postman','Figma','Canva'],
  },
];

const Skills = () => {
  return (
    <section className="page">
      <p className="eyebrow">skills</p>
      <h1 className="section-title">Tools I build with</h1>
      <p className="section-sub">
        A working toolkit spanning both ends of the stack — from pixel-level UI to the APIs and
        databases underneath.
      </p>

      <div className="grid" style={{ gap: 20 }}>
        {skillGroups.map((group) => (
          <div className="card" key={group.label}>
            <h2 style={{ fontSize: '1rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 16 }}>
              {group.label}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {group.items.map((skill) => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
