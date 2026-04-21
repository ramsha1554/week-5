import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onDeleteTodo, onToggleTodo }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500 italic">No tasks yet. Time to relax! ☕</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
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
