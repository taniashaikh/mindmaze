import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SplashScreen.css';

const SplashScreen = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show splash for 3 seconds, then redirect
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Redirect to public search after splash
      setTimeout(() => {
        navigate('/');
      }, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className={`splash-screen ${!isLoading ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="splash-animation">
          <div className="maze-icon">🧠</div>
        </div>
        <h1 className="splash-title">MINDMAZE</h1>
        <p className="splash-subtitle">Master Every Word</p>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
