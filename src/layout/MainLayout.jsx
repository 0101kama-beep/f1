import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = () => {
  return (
    <div className="app-shell" style={{ position: 'relative' }}>
      <Navbar />
      <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
        <Outlet />
      </main>
      <footer style={{ 
        padding: '6rem 0', 
        background: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)', 
        marginTop: '8rem',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.9rem'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>
            PIT<span style={{ color: 'var(--color-primary)' }}>LANE</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2rem', lineHeight: '1.8' }}>
            The ultimate companion for the 2026 FIA Formula One World Championship. 
            Stay connected with the future of motorsport.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '2px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact Us</span>
          </div>
          <p style={{ fontSize: '0.7rem', opacity: 0.5 }}>
            &copy; 2026 PITLANE. All rights reserved. <br />
            Formula 1 and F1 are trademarks of Formula One Licensing BV. This site is unofficial and is not associated in any way with the Formula 1 companies.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
