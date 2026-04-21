import React, { useState } from 'react';
import TodoList from './TodoList';

/**
 * Day 4: Main App Component
 * Holds the source of truth (the 'state').
 */
function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // 1. Add Todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // 2. Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 3. Toggle Complete
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Styles
  const containerStyle = {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center' }}>My Todo App</h1>
      
      {/* Form to add tasks */}
      <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: '5px' }}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          style={{ flexGrow: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{
          padding: '10px 15px',
          backgroundColor: '#2ecc71',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Add
        </button>
      </form>

      {/* Passing state and functions down to components */}
      <TodoList 
        todos={todos} 
        onDeleteTodo={deleteTodo} 
        onToggleTodo={toggleTodo} 
      />
    </div>
  );
}

export default App;
