import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="page" style={{ textAlign: 'center' }}>
      <p className="eyebrow">error</p>
      <h1 className="section-title" style={{ fontFamily: 'var(--font-mono)' }}>
        404: route not found
      </h1>
      <p className="section-sub" style={{ margin: '0 auto 32px' }}>
        The page you're looking for doesn't exist in this build. Head back home and try again.
      </p>
      <Link to="/" className="btn btn-primary">
        $ cd /home
      </Link>
    </section>
  );
};

export default NotFound;
