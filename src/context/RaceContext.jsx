import React, { createContext, useContext, useState, useEffect } from 'react';

const RaceContext = createContext();

export const RaceProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('pitlane-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [watched, setWatched] = useState(() => {
    const saved = localStorage.getItem('pitlane-watched');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('pitlane-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('pitlane-watched', JSON.stringify(watched));
  }, [watched]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const toggleWatched = (id) => {
    setWatched(prev => 
      prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);
  const isWatched = (id) => watched.includes(id);

  return (
    <RaceContext.Provider value={{ 
      favorites, 
      watched, 
      toggleFavorite, 
      toggleWatched, 
      isFavorite, 
      isWatched 
    }}>
      {children}
    </RaceContext.Provider>
  );
};

export const useRaces = () => {
  const context = useContext(RaceContext);
  if (!context) {
    throw new Error('useRaces must be used within a RaceProvider');
  }
  return context;
};
