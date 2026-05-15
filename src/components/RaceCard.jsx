import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Heart, ChevronRight, Zap, CheckCircle } from 'lucide-react';

const RaceCard = ({ race, isFavorite, onToggleFavorite, isWatched, onToggleWatched }) => {
  return (
    <div className="glass-card race-card" data-flip-id={race.id}>
      <div className="race-image-container" style={{ 
        height: '200px', 
        margin: '-2rem -2rem 1.5rem -2rem',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={race.image} 
          alt={race.name} 
          className="race-card-image"
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)' 
          }} 
        />
        
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.5rem' }}>
          <div style={{ background: 'var(--color-primary)', color: 'white', padding: '0.2rem 0.8rem', fontWeight: '900', fontStyle: 'italic', fontSize: '0.8rem' }}>
            ROUND {race.round}
          </div>
          {race.weekendType === 'Sprint' && (
            <div style={{ background: '#f59e0b', color: 'white', padding: '0.2rem 0.8rem', fontWeight: '900', fontStyle: 'italic', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Zap size={12} fill="white" /> SPRINT
            </div>
          )}
        </div>

        <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem', zIndex: 10 }}>
          <button 
            onClick={() => onToggleWatched(race.id)}
            className="action-btn"
            style={{ 
              background: isWatched ? 'var(--color-secondary)' : 'rgba(0,0,0,0.5)', 
              border: 'none', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(5px)',
              transition: 'var(--transition)'
            }}
            aria-label={isWatched ? "Mark as unwatched" : "Mark as watched"}
          >
            <CheckCircle size={20} color={isWatched ? 'white' : 'rgba(255,255,255,0.7)'} />
          </button>
          
          <button 
            onClick={() => onToggleFavorite(race.id)}
            className="action-btn"
            style={{ 
              background: 'rgba(0,0,0,0.5)', 
              border: 'none', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(5px)',
              transition: 'var(--transition)'
            }}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart size={20} fill={isFavorite ? 'var(--color-primary)' : 'none'} color={isFavorite ? 'var(--color-primary)' : 'white'} />
          </button>
        </div>
      </div>
      
      <div className="race-info">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {race.continent} • {race.country}
          </span>
          {isWatched && (
            <span style={{ fontSize: '0.6rem', background: 'rgba(0, 210, 190, 0.1)', color: 'var(--color-secondary)', padding: '0.1rem 0.4rem', borderRadius: '2px', fontWeight: '900', marginLeft: 'auto' }}>
              WATCHED
            </span>
          )}
        </div>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', lineHeight: '1.2', height: '3.4rem', overflow: 'hidden' }}>{race.name}</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            <Calendar size={14} />
            <span>{new Date(race.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            <MapPin size={14} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{race.circuit}</span>
          </div>
        </div>
        
        <Link to={`/race/${race.id}`} className="btn-outline" style={{ width: '100%', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '0.8rem' }}>
          Race Details <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default RaceCard;
