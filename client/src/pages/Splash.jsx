import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--card-bg)'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ textAlign: 'center' }}
      >
        <div style={{
          width: '80px',
          height: '80px',
          background: 'var(--primary)',
          color: 'white',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          fontWeight: 'bold',
          margin: '0 auto 1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          V
        </div>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
          VNRConnect
        </h1>
        <p style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: '500' }}>
          Senior–Junior Guidance Platform
        </p>
      </motion.div>
    </div>
  );
};

export default Splash;
