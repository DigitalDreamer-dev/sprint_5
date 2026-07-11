import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
function TaskCard({ task, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };
  return (
    <div ref={setNodeRef} style={style} className="task-card">
      <div className="drag-handle" {...listeners} {...attributes}>
        ⠿ Drag
      </div>
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <h3>{task.text}</h3>
      )}

      <p className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </p>
      <div className="task-action">
        {isEditing ? (
          <button
            onClick={() => {
              const trimmedText = newText.trim();

              if (trimmedText === "") return;

              if (trimmedText !== task.text) {
                editTask(task.id, trimmedText);
              }

              setIsEditing(false);
            }}
          >
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}

        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskCard;
