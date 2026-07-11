import Column from "./Column";
import { DndContext } from "@dnd-kit/core";

function Board({ tasks, deleteTask, moveTask, editTask, search }) {
  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    moveTask(active.id, over.id);
  }
  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="board">
        <Column
          title="To Do"
          tasks={tasks}
          status="todo"
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          search={search}
        />

        <Column
          title="In Progress"
          tasks={tasks}
          status="progress"
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          search={search}
        />

        <Column
          title="Done"
          tasks={tasks}
          status="done"
          deleteTask={deleteTask}
          moveTask={moveTask}
          editTask={editTask}
          search={search}
        />
      </div>
    </DndContext>
  );
}

export default Board;
