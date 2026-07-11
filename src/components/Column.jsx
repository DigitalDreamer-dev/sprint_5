import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
function Column({ title, tasks, status, deleteTask, editTask, search }) {
  const { setNodeRef } = useDroppable({
    id: status,
  });
  const searchTerm = search.toLowerCase();

  const filteredTasks = tasks.filter(
    (task) =>
      task.status === status && task.text.toLowerCase().includes(searchTerm),
  );

  return (
    <div ref={setNodeRef} className="column">
      <h2 className={`column-title ${status}`}>{title}</h2>

      {filteredTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

export default Column;
