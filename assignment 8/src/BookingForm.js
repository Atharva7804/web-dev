import React, { useState } from 'react';

export default function BookingForm({ movie, onCancel, onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !mobile) {
      alert('Please fill all fields');
      return;
    }
    onSubmit({ name, email, mobile });
  }

  return (
    <div>
      <button className="btn" onClick={onCancel}>&larr; Back</button>
      <h2 style={{ marginTop: 12 }}>Booking for {movie.title}</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />

        <label>Mobile</label>
        <input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile number" />

        <div className="btn-row">
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn primary">Submit</button>
        </div>
      </form>
    </div>
  );
}
