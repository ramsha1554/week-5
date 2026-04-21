import React from 'react';
import ProfileCard from './ProfileCard';

/**
 * Day 3: App Component
 * This is the 'Parent' that renders multiple Child components with different data.
 */
function App() {
  const pageStyle = {
    padding: '40px',
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  };

  const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Our Team</h1>
      
      <div style={gridStyle}>
        {/* We reuse the same component but pass different 'props' */}
        <ProfileCard 
          name="Sara Johnson" 
          role="Frontend Developer" 
          bio="Loves React and CSS art. Passionate about UI/UX."
          imageUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
        />

        <ProfileCard 
          name="Mike Ross" 
          role="Backend Engineer" 
          bio="Node.js wizard and database architecture expert."
          imageUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"
        />

        <ProfileCard 
          name="Leo Messi" 
          role="Project Manager" 
          bio="Ensures everything runs smooth and on time."
          imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
        />
      </div>
    </div>
  );
}

export default App;
