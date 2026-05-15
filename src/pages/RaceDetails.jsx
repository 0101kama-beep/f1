import React from 'react';
import { useParams, Link } from 'react-router-dom';
import racesData from '../data/races.json';
import { useRaces } from '../context/RaceContext';
import { ArrowLeft, Map, Trophy, Heart, CheckCircle, Zap, MapPin, Calendar as CalendarIcon } from 'lucide-react';

const RaceDetails = () => {
  const { id } = useParams();
  const race = racesData.find(r => r.id === id);
  const { isFavorite, isWatched, toggleFavorite, toggleWatched } = useRaces();

  if (!race) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <h2>Race not found</h2>
        <Link to="/calendar" className="btn-f1" style={{ marginTop: '2rem' }}>Back to Calendar</Link>
      </div>
    );
  }

  const favorite = isFavorite(id);
  const watched = isWatched(id);

  return (
    <div className="race-details-page carbon-bg" style={{ minHeight: '100vh' }}>
      {/* Hero Header */}
      <div className="race-hero" style={{ height: '60vh', position: 'relative', overflow: 'hidden' }}>
        <img src={race.image} alt={race.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--color-bg), transparent)' }}></div>
        <div className="container" style={{ position: 'absolute', bottom: '4rem', left: '0', right: '0' }}>
          <Link to="/calendar" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', marginBottom: '2rem' }}>
            <ArrowLeft size={16} /> Back to Calendar
          </Link>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ background: 'var(--color-primary)', color: 'white', padding: '0.2rem 1rem', fontWeight: '900', fontStyle: 'italic', fontSize: '1rem' }}>
                  ROUND {race.round}
                </span>
                <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
                  {race.continent} • {race.country}
                </span>
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: '1', marginBottom: '1rem' }}>{race.name}</h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={20} color="var(--color-primary)" /> {race.circuit} • {race.city}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => toggleWatched(id)}
                className={`btn-action ${watched ? 'active' : ''}`}
                style={{ 
                  background: watched ? 'var(--color-secondary)' : 'rgba(255,255,255,0.05)',
                  borderColor: watched ? 'var(--color-secondary)' : 'var(--color-border)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2rem',
                  fontWeight: '800',
                  borderRadius: '4px',
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                <CheckCircle size={20} fill={watched ? 'white' : 'none'} />
                {watched ? 'WATCHED' : 'MARK AS WATCHED'}
              </button>
              
              <button 
                onClick={() => toggleFavorite(id)}
                className={`btn-action ${favorite ? 'active' : ''}`}
                style={{ 
                  background: favorite ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)',
                  borderColor: favorite ? 'var(--color-primary)' : 'var(--color-border)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2rem',
                  fontWeight: '800',
                  borderRadius: '4px',
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                <Heart size={20} fill={favorite ? 'white' : 'none'} />
                {favorite ? 'FAVORITED' : 'ADD TO GARAGE'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 0' }}>
        <div className="grid-container">
          <div className="col-two-thirds">
            <h2 className="section-title">Grand Prix Overview</h2>
            <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--color-text-muted)' }}>
                {race.description || "Experience the pinnacle of motorsport in the 2026 season. With the new technical regulations and 100% sustainable fuels, every race promises to be a revolutionary spectacle of speed and strategy."}
              </p>
              
              <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                <div className="stat-item">
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-primary)', textTransform: 'uppercase', fontWeight: '800', marginBottom: '0.5rem' }}>Weekend Type</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Zap size={18} color={race.weekendType === 'Sprint' ? '#f59e0b' : 'var(--color-text-muted)'} />
                    <span style={{ fontSize: '1.4rem', fontWeight: '900' }}>{race.weekendType}</span>
                  </div>
                </div>
                <div className="stat-item">
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-primary)', textTransform: 'uppercase', fontWeight: '800', marginBottom: '0.5rem' }}>Race Date</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CalendarIcon size={18} color="var(--color-text-muted)" />
                    <span style={{ fontSize: '1.4rem', fontWeight: '900' }}>{new Date(race.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-third">
            <h2 className="section-title">Circuit Data</h2>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '2rem', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
                <Map size={60} color="var(--color-primary)" opacity={0.5} />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: '700' }}>Laps</span>
                  <span style={{ fontWeight: '900' }}>{race.laps || 58}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: '700' }}>Circuit Length</span>
                  <span style={{ fontWeight: '900' }}>{race.length || "5.278 km"}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: '700' }}>Race Distance</span>
                  <span style={{ fontWeight: '900' }}>{race.distance || "306.124 km"}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: '700' }}>New in 2026</span>
                  <span style={{ fontWeight: '900', color: race.new ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{race.new ? 'YES' : 'NO'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaceDetails;
