import React, { useState } from 'react';

/**
 * Day 1: Counter Project
 * Goal: Understand useState for state management.
 */
function App() {
  // 1. Initialize state. 'count' is the value, 'setCount' is the updater function.
  const [count, setCount] = useState(0);

  // 2. Logic functions
  const increment = () => {
    // We use the functional update pattern (prev => prev + 1) for reliability
    setCount(prevCount => prevCount + 1);
  };

  const decrement = () => {
    // Prevent count from going below 0 (optional logic)
    if (count > 0) {
      setCount(prevCount => prevCount - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  // 3. UI Styling (Inline for simplicity on Day 1)
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f4f7f6',
    },
    card: {
      padding: '2rem',
      borderRadius: '12px',
      backgroundColor: '#fff',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      textAlign: 'center',
    },
    display: {
      fontSize: '4rem',
      margin: '1rem 0',
      color: count > 10 ? '#ff4757' : '#2f3542', // Dynamic styling!
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px',
    },
    button: {
      padding: '10px 20px',
      fontSize: '1rem',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '5px',
      transition: 'opacity 0.2s',
    },
    incBtn: { backgroundColor: '#2ecc71', color: 'white' },
    decBtn: { backgroundColor: '#e67e22', color: 'white' },
    resetBtn: { backgroundColor: '#3498db', color: 'white' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Simple Counter</h1>
        <p>A beginner project to learn <code>useState</code></p>
        
        {/* The Display */}
        <div style={styles.display}>{count}</div>

        {/* The Controls */}
        <div style={styles.buttonGroup}>
          <button 
            style={{...styles.button, ...styles.decBtn}} 
            onClick={decrement}
          >
            - Decrement
          </button>
          
          <button 
            style={{...styles.button, ...styles.resetBtn}} 
            onClick={reset}
          >
            Reset
          </button>

          <button 
            style={{...styles.button, ...styles.incBtn}} 
            onClick={increment}
          >
            + Increment
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
