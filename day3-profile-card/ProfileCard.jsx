import React from 'react';

/**
 * Day 3: ProfileCard Component
 * This is a 'Child' component that receives data via 'props'.
 */
function ProfileCard({ name, role, bio, imageUrl }) {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '15px',
    padding: '20px',
    width: '250px',
    textAlign: 'center',
    backgroundColor: '#fff',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    margin: '10px',
  };

  const imageStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '15px',
    border: '3px solid #3498db',
  };

  return (
    <div style={cardStyle}>
      <img 
        src={imageUrl || 'https://via.placeholder.com/100'} 
        alt={name} 
        style={imageStyle} 
      />
      <h2 style={{ margin: '10px 0', color: '#2c3e50' }}>{name}</h2>
      <h4 style={{ color: '#3498db', fontWeight: 'normal' }}>{role}</h4>
      <p style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>{bio}</p>
      
      <button style={{
        marginTop: '15px',
        padding: '8px 15px',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        View Portfolio
      </button>
    </div>
  );
}

export default ProfileCard;
