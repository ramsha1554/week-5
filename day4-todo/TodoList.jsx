import React from 'react';
import TodoItem from './TodoItem';

/**
 * Day 4: TodoList Component
 * Loops through the todos array and renders each item.
 */
function TodoList({ todos, onDeleteTodo, onToggleTodo }) {
  const listStyle = {
    marginTop: '20px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  };

  if (todos.length === 0) {
    return <p style={{ textAlign: 'center', color: '#888' }}>No tasks yet! Add one below.</p>;
  }

  return (
    <div style={listStyle}>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onDelete={onDeleteTodo} 
          onToggle={onToggleTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
