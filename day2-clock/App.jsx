import React, { useState, useEffect } from 'react';

/**
 * Day 2: Live Clock Project
 * Goal: Understand useEffect for side effects (timers).
 */
function App() {
  // 1. State to hold the current time string
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // 2. The useEffect Hook
  useEffect(() => {
    // This code runs when the component mounts (appears on screen)
    console.log("Clock started!");

    // Set up an interval to update time every 1 second
    const intervalId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // 3. CLEANUP FUNCTION
    // This is crucial! It stops the clock when the component is removed.
    return () => {
      console.log("Clock stopped (cleaned up).");
      clearInterval(intervalId);
    };
  }, []); // Empty array [] means "run only once on mount"

  // Styling
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: '#282c34',
      color: 'white',
      fontFamily: '"Courier New", Courier, monospace',
    },
    clockFace: {
      fontSize: '6rem',
      padding: '20px 40px',
      border: '4px solid #61dafb',
      borderRadius: '20px',
      boxShadow: '0 0 20px #61dafb',
      backgroundColor: 'rgba(0,0,0,0.3)',
    }
  };

  return (
    <div style={styles.container}>
      <h1>Live Digital Clock</h1>
      <p>Mastering the <code>useEffect</code> Hook</p>
      
      <div style={styles.clockFace}>
        {time}
      </div>
    </div>
  );
}

export default App;
