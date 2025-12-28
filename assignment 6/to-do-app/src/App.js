import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  function addTask() {
    const trimmed = task.trim();
    if (!trimmed) return;
    const next = [...tasks, trimmed].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    setTasks(next);
    setTask('');
  }

  function deleteTask(index) {
    setTasks(prev => {
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') addTask();
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo List</h1>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input
            id="new-task"
            aria-label="New task"
            value={task}
            onChange={e => setTask(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Add a new task"
          />
          <button onClick={addTask} id="add-button">Add</button>
        </div>

        <ul id="todo-list" style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((t, i) => (
            <li key={t + i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ flexGrow: 1 }}>{t}</span>
              <button onClick={() => deleteTask(i)} aria-label={`Delete ${t}`}>Delete</button>
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
