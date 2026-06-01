import TodoItem from "./TodoItem";

function TodoList({ tasks, toggleTask }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
        />
      ))}
    </ul>
  );
}

export default TodoList;