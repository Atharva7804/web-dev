import React from 'react';

export default function MovieDetails({ movie, onBack, onBook }) {
  return (
    <div>
      <button className="btn" onClick={onBack}>&larr; Back</button>
      <div className="details" style={{ marginTop: 12 }}>
        <img
          src={movie.image}
          alt={movie.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'this is not working';
          }}
        />
        <div className="info">
          <h2>{movie.title}</h2>
          <p>{movie.description}</p>
          <div className="btn-row">
            <button className="btn primary" onClick={onBook}>Book Seat</button>
          </div>
        </div>
      </div>
    </div>
  );
}
