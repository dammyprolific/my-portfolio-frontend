import React from 'react';

const educationList = [
  {
    school: 'Kwara State Polytechnic',
    degree: 'HND in Procurement and Supply Chain Management',
    year: '2019 — 2021',
  },
  {
    school: 'Jobberman Academy',
    degree: 'Certification in jobberman Soft Skills',
    year: '2022 — 2023',
  },
  {
    school: 'New Horizon Institute',
    degree: 'Certification in Backend Development',
    year: '2023 — 2024',
  },
  {
    school: 'New Horizon Institute',
    degree: 'Certification in Frontend Development',
    year: '2024 — 2025',
  }
];

const Education = () => {
  return (
    <section className="page">
      <p className="eyebrow">education</p>
      <h1 className="section-title">Academic background</h1>
      <p className="section-sub">Formal education and certifications.</p>

      <div className="timeline">
        {educationList.map((edu) => (
          <div className="timeline-item card" key={edu.school}>
            <p className="timeline-dates">{edu.year}</p>
            <h2 style={{ fontSize: '1.1rem', marginTop: 6 }}>{edu.degree}</h2>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>{edu.school}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
