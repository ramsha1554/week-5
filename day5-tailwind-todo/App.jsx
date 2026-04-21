import React, { useState } from 'react';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue("");
  };

  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 shadow-inner">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden p-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">Task Master</h1>
          <p className="text-gray-400 text-sm mt-1">Organize your Day 5 projects</p>
        </header>

        <form onSubmit={handleAddTodo} className="flex space-x-2">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all font-medium"
            placeholder="Add a new task..."
          />
          <button 
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:transform active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            Add
          </button>
        </form>

        <TodoList 
          todos={todos} 
          onDeleteTodo={deleteTodo} 
          onToggleTodo={toggleTodo} 
        />

        <footer className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            {todos.filter(t => !t.completed).length} tasks remaining
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
