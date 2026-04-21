import React from 'react';

function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div className="flex items-center justify-between p-4 mb-2 bg-white border-l-4 border-blue-500 rounded-lg shadow-sm transition-all hover:shadow-md">
      <div 
        onClick={() => onToggle(todo.id)}
        className="flex items-center space-x-3 cursor-pointer flex-grow"
      >
        <div className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
          {todo.completed && <span className="text-white text-xs">✓</span>}
        </div>
        <span className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`}>
          {todo.text}
        </span>
      </div>
      
      <button 
        onClick={() => onDelete(todo.id)}
        className="px-3 py-1 text-sm font-semibold text-red-500 hover:text-white hover:bg-red-500 border border-red-500 rounded-md transition-colors"
      >
        Remove
      </button>
    </div>
  );
}

export default TodoItem;
