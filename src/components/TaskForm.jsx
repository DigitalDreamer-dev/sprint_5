import { useState } from "react";

function TaskForm({ addTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("");

  function handleSubmit() {
    if (text.trim() === "") return;

    if (priority === "") {
      alert("Please select a priority");
      return;
    }

    addTask(text, priority);

    setText("");
    setPriority("");
  }

  return (
    <form
      className="task-form"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <input
        type="text"
        placeholder="Enter Task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="" disabled>
          Select Priority
        </option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}
export default TaskForm;
