import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  function addTask() {
    if (!text.trim()) return;

    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
    setText("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  const visibleTasks = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div style={{ padding: 20, maxWidth: 400 }}>
      <h2>Todo List</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={addTask}>Add</button>

      <p>
        Pending: {pendingCount} | Completed: {completedCount}
      </p>

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <ul>
        {visibleTasks.map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTask(t.id)}
            />
            <span style={{ textDecoration: t.completed ? "line-through" : "" }}>
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
