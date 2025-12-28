import React from 'react';

export default function Confirmation({ booking, onDone }) {
  return (
    <div>
      <h2>Booking Confirmed</h2>
      <div className="confirm">
        <p><strong>Booking ID:</strong> {booking.id}</p>
        <p><strong>Movie:</strong> {booking.movie.title}</p>
        <p><strong>Name:</strong> {booking.name}</p>
        <p><strong>Email:</strong> {booking.email}</p>
        <p><strong>Mobile:</strong> {booking.mobile}</p>
      </div>
      <div style={{ marginTop: 16 }}>
        <button className="btn primary" onClick={onDone}>Back to List</button>
      </div>
    </div>
  );
}
