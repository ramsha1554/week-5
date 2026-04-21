import React from 'react';

/**
 * Day 4: TodoItem Component
 * Handles displaying a single todo and its delete button.
 */
function TodoItem({ todo, onDelete, onToggle }) {
  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#fff',
  };

  const textStyle = {
    textDecoration: todo.completed ? 'line-through' : 'none',
    color: todo.completed ? '#888' : '#333',
    cursor: 'pointer',
    flexGrow: 1,
  };

  return (
    <div style={itemStyle}>
      <span 
        style={textStyle} 
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      
      <button 
        onClick={() => onDelete(todo.id)}
        style={{
          backgroundColor: '#ff4757',
          color: 'white',
          border: 'none',
          padding: '5px 10px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
