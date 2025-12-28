import React, { useState } from 'react';
import './App.css';
import MovieList from './MovieList';
import MovieDetails from './MovieDetails';
import BookingForm from './BookingForm';
import Confirmation from './Confirmation';

function App() {
  const [page, setPage] = useState('list'); // list, details, form, confirm
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [booking, setBooking] = useState(null);

  const movies = [
  {
    id: 1,
    title: "InterStellar",
    image: "https://i.pinimg.com/736x/09/d5/3d/09d53d45b686ca7e6c39c9e51412ed26.jpg",
    description: "Action thriller movie."
  },
  {
    id: 2,
    title: "Leo",
    image: "https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg",
    description: "Mass action entertainer."
  },
  {
    id: 3,
    title: "Jawan",
    image: "https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg",
    description: "High voltage action drama."
  },
  {
    id: 4,
    title: "Animal",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbRl04Ae2UR3PPIyF6yAN0LSbcN2MLRKVqSezJrW7W2huY930vaiIXnZUOu4tmFIX9i9uhTgPiQRhX1oFL-M6U5BsXghd6V6cY4P-Pcdo6yQ&s=10",
    description: "Intense crime drama."
  }
  // add more movies here
];


  function handleSelect(movie) {
    setSelectedMovie(movie);
    setPage('details');
  }

  function handleBook() {
    setPage('form');
  }

  function handleSubmitBooking(formData) {
    const bookingId = Math.random().toString(36).slice(2, 10).toUpperCase();
    setBooking({ id: bookingId, ...formData, movie: selectedMovie });
    setPage('confirm');
  }

  function handleBackToList() {
    setSelectedMovie(null);
    setBooking(null);
    setPage('list');
  }

  return (
    <div className="App container">
      <header className="app-header">
        <h1>Movie Booking</h1>
      </header>

      <main>
        {page === 'list' && (
          <MovieList movies={movies} onSelect={handleSelect} />
        )}

        {page === 'details' && selectedMovie && (
          <MovieDetails movie={selectedMovie} onBack={() => setPage('list')} onBook={handleBook} />
        )}

        {page === 'form' && selectedMovie && (
          <BookingForm movie={selectedMovie} onCancel={() => setPage('details')} onSubmit={handleSubmitBooking} />
        )}

        {page === 'confirm' && booking && (
          <Confirmation booking={booking} onDone={handleBackToList} />
        )}
      </main>
    </div>
  );
}

export default App;
