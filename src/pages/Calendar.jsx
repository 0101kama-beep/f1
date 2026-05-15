import React, { useState, useRef, useMemo } from 'react';
import racesData from '../data/races.json';
import RaceCard from '../components/RaceCard';
import { useRaces } from '../context/RaceContext';
import { Search, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Calendar = () => {
  const { toggleFavorite, toggleWatched, favorites, watched } = useRaces();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeContinent, setActiveContinent] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const gridRef = useRef();

  const continents = ['All', 'Americas', 'Asia', 'Europe', 'Oceania'];
  const types = ['All', 'Standard', 'Sprint'];

  const filteredRaces = useMemo(() => {
    return racesData.filter(race => {
      const matchesSearch = race.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          race.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContinent = activeContinent === 'All' || race.continent === activeContinent;
      const matchesType = activeType === 'All' || race.weekendType === activeType;
      
      return matchesSearch && matchesContinent && matchesType;
    });
  }, [searchTerm, activeContinent, activeType]);

  const { contextSafe } = useGSAP({ scope: gridRef });

  useGSAP(() => {
    gsap.from('.race-card-wrapper', {
      opacity: 0,
      y: 30,
      stagger: 0.05,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, { dependencies: [], scope: gridRef });

  const handleFilterChange = contextSafe((type, value) => {
    const state = Flip.getState('.race-card-wrapper');
    
    if (type === 'continent') setActiveContinent(value);
    if (type === 'type') setActiveType(value);
    
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        stagger: 0.05,
        onComplete: () => {
          ScrollTrigger.refresh();
        }
      });
    });
  });

  return (
    <div className="calendar-page carbon-bg" style={{ minHeight: '100vh', padding: '4rem 0' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem' }}>
          <h1 className="section-title">Race Calendar</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
            The full 24-race schedule for the 2026 FIA Formula One World Championship.
          </p>
        </div>

        {/* Filters Section */}
        <div className="filters-container glass-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
            {/* Search */}
            <div style={{ flex: '1', minWidth: '250px' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Search races, countries..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ 
                    width: '100%',
                    background: 'rgba(255,255,255,0.05)', 
                    border: '1px solid var(--color-border)', 
                    color: 'white', 
                    padding: '0.8rem 1rem 0.8rem 3rem', 
                    outline: 'none',
                    borderRadius: '4px'
                  }}
                />
                {searchTerm && (
                  <X 
                    size={16} 
                    style={{ position: 'absolute', right: '1rem', cursor: 'pointer' }} 
                    onClick={() => setSearchTerm('')}
                  />
                )}
              </div>
            </div>

            {/* Continent Filter */}
            <div>
              <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.5rem', fontWeight: '800' }}>Continent</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {continents.map(c => (
                  <button 
                    key={c}
                    onClick={() => handleFilterChange('continent', c)}
                    className={`filter-chip ${activeContinent === c ? 'active' : ''}`}
                    style={{
                      padding: '0.4rem 1rem',
                      fontSize: '0.8rem',
                      borderRadius: '20px',
                      border: '1px solid',
                      borderColor: activeContinent === c ? 'var(--color-primary)' : 'var(--color-border)',
                      background: activeContinent === c ? 'var(--color-primary)' : 'transparent',
                      color: activeContinent === c ? 'white' : 'var(--color-text-muted)',
                      cursor: 'pointer',
                      transition: 'var(--transition)'
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.5rem', fontWeight: '800' }}>Weekend Type</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {types.map(t => (
                  <button 
                    key={t}
                    onClick={() => handleFilterChange('type', t)}
                    className={`filter-chip ${activeType === t ? 'active' : ''}`}
                    style={{
                      padding: '0.4rem 1rem',
                      fontSize: '0.8rem',
                      borderRadius: '20px',
                      border: '1px solid',
                      borderColor: activeType === t ? 'var(--color-primary)' : 'var(--color-border)',
                      background: activeType === t ? 'var(--color-primary)' : 'transparent',
                      color: activeType === t ? 'white' : 'var(--color-text-muted)',
                      cursor: 'pointer',
                      transition: 'var(--transition)'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div ref={gridRef} className="grid-container">
          {filteredRaces.map(race => (
            <div key={race.id} className="col-third race-card-wrapper">
              <RaceCard 
                race={race} 
                isFavorite={favorites.includes(race.id)}
                onToggleFavorite={toggleFavorite}
                isWatched={watched.includes(race.id)}
                onToggleWatched={toggleWatched}
              />
            </div>
          ))}
        </div>

        {filteredRaces.length === 0 && (
          <div style={{ textAlign: 'center', padding: '8rem 0' }}>
            <h2 style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>No races found</h2>
            <p>Try adjusting your filters or search terms.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setActiveContinent('All');
                setActiveType('All');
              }}
              className="btn-outline"
              style={{ marginTop: '2rem' }}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
