import { useState } from 'react';

function Todo() {

  const [tasks, setTasks] = useState([
    { id: 1, name: "Learn React", done: false },
    { id: 2, name: "Do Homework", done: false },
    { id: 3, name: "Practice JS", done: false }
  ]);

  function toggleDone(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  return (
    <div>
        
      <h1>Todo List</h1>
      <ul>
        {tasks.map(task => (
          <li
            key={task.id}
            style={{
              textDecoration: task.done ? "line-through" : "none"
            }}>

            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleDone(task.id)}/>
              
            {task.name}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Todo;