import "./App.css";
import SearchBar from "./components/SearchBar";
import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import Board from "./components/Board";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  function addTask(text, priority) {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    const alreadyExists = tasks.some(
      (task) => task.text.toLowerCase() === trimmedText.toLowerCase(),
    );

    if (alreadyExists) return;
    const newTask = {
      id: Date.now(),
      text: text,
      priority: priority,
      status: "todo",
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }
  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }
  function moveTask(id, newStatus) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  }
  function editTask(id, newText) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task,
      ),
    );
  }
  // console.log(tasks);
  return (
    <>
      <nav className="nav">
        <div className="nav-content">
          <h1>Task Manager Board</h1>

          <div className="nav-bottom">
            <p>Organize your work efficiently</p>

            <div className="task-counter">
              <span>{tasks.length}</span>
              <small>Tasks</small>
            </div>
          </div>
        </div>
      </nav>

      <div className="app">
        <TaskForm addTask={addTask} />
        <SearchBar search={search} setSearch={setSearch} />
        <Board
          tasks={tasks}
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          search={search}
        />
      </div>
    </>
  );
}

export default App;
