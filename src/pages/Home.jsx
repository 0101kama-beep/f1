import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ChevronRight, Calendar, Flag, Zap, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import racesData from '../data/races.json';

const Home = () => {
  const container = useRef();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Find the next race
  const nextRace = useMemo(() => {
    const now = new Date();
    // In this context, "now" is May 11, 2026
    const mockNow = new Date('2026-05-11T12:00:00'); 
    return racesData.find(race => new Date(race.date) > mockNow) || racesData[0];
  }, []);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date('2026-05-11T12:00:00'); // Mocking the date to May 11, 2026
      const raceDate = new Date(nextRace.date);
      const difference = raceDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [nextRace]);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Hero Reveal
    tl.from('.hero-subtitle', {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.hero-title span', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out'
    }, '-=0.8')
    .from('.hero-description', {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: 'power3.out'
    }, '-=1')
    .from('.hero-cta', {
      opacity: 0,
      scale: 0.9,
      duration: 1,
      ease: 'back.out(1.7)'
    }, '-=0.8')
    .from('.countdown-box', {
      opacity: 0,
      x: 50,
      rotateY: -20,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1.2');

    // Countdown Number Animation (The initial "count up" feel)
    gsap.from('.time-value', {
      textContent: 0,
      duration: 2,
      ease: 'power2.out',
      snap: { textContent: 1 },
      stagger: 0.1,
    });

    // Scroll Reveal for Stats
    gsap.from('.stat-card', {
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 80%',
      },
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.3,
      ease: 'power3.out'
    });

  }, { scope: container });

  return (
    <div ref={container} className="home-page carbon-bg" style={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <section className="hero-section container" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div className="hero-content">
          <p className="hero-subtitle" style={{ color: 'var(--color-primary)', fontWeight: '800', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            FIA Formula 1 World Championship 2026
          </p>
          <h1 className="hero-title">
            <span style={{ display: 'block' }}>RACE INTO</span>
            <span style={{ display: 'block', color: 'var(--color-primary)' }}>THE FUTURE</span>
          </h1>
          <p className="hero-description" style={{ maxWidth: '600px', fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem' }}>
            Experience the new era of motorsport. More power, more speed, and a whole new generation of 100% sustainable fuels.
          </p>
          <div className="hero-cta" style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/calendar" className="btn-f1">
              View Calendar <ChevronRight size={20} />
            </Link>
            <Link to="/season" className="btn-outline">
              My Season
            </Link>
          </div>
        </div>

        {/* Countdown Section */}
        <div className="countdown-box glass-card" style={{ position: 'absolute', bottom: '2rem', right: '2rem', maxWidth: '400px', width: '100%', perspective: '1000px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Clock size={18} color="var(--color-primary)" />
            <span style={{ fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Next Grand Prix</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="time-unit">
              <span className="time-value" style={{ fontSize: '2.5rem', fontWeight: '900', display: 'block', color: 'var(--color-primary)' }}>
                {timeLeft.days}
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800' }}>Days</span>
            </div>
            <div className="time-unit">
              <span className="time-value" style={{ fontSize: '2.5rem', fontWeight: '900', display: 'block' }}>
                {timeLeft.hours}
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800' }}>Hours</span>
            </div>
            <div className="time-unit">
              <span className="time-value" style={{ fontSize: '2.5rem', fontWeight: '900', display: 'block' }}>
                {timeLeft.minutes}
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800' }}>Mins</span>
            </div>
            <div className="time-unit">
              <span className="time-value" style={{ fontSize: '2.5rem', fontWeight: '900', display: 'block', opacity: 0.7 }}>
                {timeLeft.seconds}
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: '800' }}>Secs</span>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <p style={{ fontSize: '1rem', fontWeight: '900', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
              {nextRace.name}
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: '600' }}>
              {nextRace.circuit} • {new Date(nextRace.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="stats-section container" style={{ padding: '8rem 0' }}>
        <h2 className="section-title">2026 Season Highlights</h2>
        <div className="grid-container">
          <div className="col-third glass-card stat-card">
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>24</h3>
            <p style={{ color: 'var(--color-text)', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.8rem' }}>Races Across 5 Continents</p>
          </div>
          <div className="col-third glass-card stat-card">
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>11</h3>
            <p style={{ color: 'var(--color-text)', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.8rem' }}>Teams Including Cadillac</p>
          </div>
          <div className="col-third glass-card stat-card">
            <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>100%</h3>
            <p style={{ color: 'var(--color-text)', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.8rem' }}>Sustainable Bio-Fuels</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
