import React, { useRef } from 'react';
import racesData from '../data/races.json';
import RaceCard from '../components/RaceCard';
import { useRaces } from '../context/RaceContext';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

const Garage = () => {
  const { favorites, toggleFavorite, watched, toggleWatched } = useRaces();
  const gridRef = useRef();

  const handleToggleFavorite = (id) => {
    const state = Flip.getState('.race-card-wrapper');
    toggleFavorite(id);
    
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        ease: 'power3.inOut',
        stagger: 0.05,
        onEnter: elements => gsap.fromTo(elements, {opacity: 0, scale: 0.8}, {opacity: 1, scale: 1, duration: 0.5}),
        onLeave: elements => gsap.to(elements, {opacity: 0, scale: 0.8, duration: 0.5})
      });
    });
  };

  const favoriteRaces = racesData.filter(race => favorites.includes(race.id));

  return (
    <div className="garage-page carbon-bg" style={{ minHeight: '100vh', padding: '4rem 0' }}>
      <div className="container">
        <h1 className="section-title">My Garage</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '4rem' }}>
          Your personal collection of favorite races and saved highlights.
        </p>

        {favoriteRaces.length > 0 ? (
          <div ref={gridRef} className="grid-container">
            {favoriteRaces.map(race => (
              <div key={race.id} className="col-third race-card-wrapper">
                <RaceCard 
                  race={race} 
                  isFavorite={true}
                  onToggleFavorite={handleToggleFavorite}
                  isWatched={watched.includes(race.id)}
                  onToggleWatched={toggleWatched}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
            <Heart size={60} color="var(--color-border)" style={{ marginBottom: '2rem' }} />
            <h2 style={{ marginBottom: '1rem' }}>Your Garage is Empty</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem' }}>
              Start exploring the calendar and favorite the races you're most excited about.
            </p>
            <Link to="/calendar" className="btn-f1">Explore Calendar</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Garage;
