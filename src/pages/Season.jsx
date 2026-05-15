import React, { useMemo } from 'react';
import racesData from '../data/races.json';
import { useRaces } from '../context/RaceContext';
import { CheckCircle, Clock, Play, Award, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Season = () => {
  const { watched } = useRaces();
  
  const watchedRaces = useMemo(() => {
    return racesData
      .filter(race => watched.includes(race.id))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [watched]);

  const stats = useMemo(() => {
    return {
      totalWatched: watched.length,
      continents: [...new Set(watchedRaces.map(r => r.continent))].length,
      sprints: watchedRaces.filter(r => r.weekendType === 'Sprint').length
    };
  }, [watchedRaces]);

  return (
    <div className="season-page carbon-bg" style={{ minHeight: '100vh', padding: '4rem 0' }}>
      <div className="container">
        <h1 className="section-title">Ma Saison</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '4rem' }}>
          Your personal race log. A chronological record of the 2026 season as you experienced it.
        </p>

        <div className="grid-container">
          <div className="col-two-thirds">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Play size={18} color="var(--color-primary)" /> WATCHED LOG
            </h2>
            
            {watchedRaces.length > 0 ? (
              <div className="timeline" style={{ position: 'relative', paddingLeft: '2rem' }}>
                <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '2px', background: 'var(--color-border)', opacity: 0.3 }}></div>
                
                {watchedRaces.map((race, index) => (
                  <div key={race.id} className="glass-card timeline-item" style={{ marginBottom: '2rem', position: 'relative' }}>
                    <div style={{ 
                      position: 'absolute', 
                      left: '-2.5rem', 
                      top: '1.5rem', 
                      background: 'var(--color-secondary)', 
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      border: '4px solid var(--color-bg)',
                      zIndex: 2,
                      boxShadow: '0 0 10px var(--color-secondary)'
                    }}></div>
                    
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                      <div style={{ width: '100px', height: '60px', borderRadius: '4px', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={race.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <span style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--color-primary)', textTransform: 'uppercase' }}>
                              Round {race.round} • {race.weekendType}
                            </span>
                            <h3 style={{ margin: '0.2rem 0' }}>{race.name}</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                              {new Date(race.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
                            </p>
                          </div>
                          <Link to={`/race/${race.id}`} className="btn-icon">
                            <ChevronRight size={20} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <Calendar size={48} color="var(--color-border)" style={{ marginBottom: '1.5rem' }} />
                <h3>No races watched yet</h3>
                <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem', marginBottom: '2rem' }}>
                  Mark races as "Watched" in the calendar to build your personal season log.
                </p>
                <Link to="/calendar" className="btn-f1">Go to Calendar</Link>
              </div>
            )}
          </div>

          <div className="col-third">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={18} color="var(--color-accent)" /> SEASON STATS
            </h2>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800', marginBottom: '0.5rem' }}>Races Watched</p>
                  <p style={{ fontSize: '2.5rem', fontWeight: '900' }}>{stats.totalWatched} <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}>/ 24</span></p>
                  <div style={{ width: '100%', height: '4px', background: 'var(--color-border)', marginTop: '1rem', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${(stats.totalWatched / 24) * 100}%`, height: '100%', background: 'var(--color-primary)' }}></div>
                  </div>
                </div>
                
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800', marginBottom: '1rem' }}>Milestones</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.9rem' }}>Continents Visited</span>
                      <span style={{ fontWeight: '800' }}>{stats.continents}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.9rem' }}>Sprint Weekends</span>
                      <span style={{ fontWeight: '800' }}>{stats.sprints}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Season;
