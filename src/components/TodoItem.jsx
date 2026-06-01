function TodoItem({ task, toggleTask }) {
  return (
    <li>
      <span>{task.text}</span>

      <button
        onClick={() => toggleTask(task.id)}
      >
        {task.completed
          ? "Deshacer"
          : "Completar"}
      </button>
    </li>
  );
}

export default TodoItem;