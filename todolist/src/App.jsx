import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task === "") return;

    setTodos([
      ...todos,
      { text: task, completed: false }
    ]);

    setTask("");
  };

  const toggleComplete = (index) => {
    const updatedTodos = [...todos];

    updatedTodos[index].completed =
      !updatedTodos[index].completed;

    setTodos(updatedTodos);
  };

  const deleteTodo = (index) => {
    const updatedTodos =
      todos.filter((_, i) => i !== index);

    setTodos(updatedTodos);
  };

  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTodo}>
        Add
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span
              style={{
                textDecoration:
                  todo.completed
                    ? "line-through"
                    : "none"
              }}
            >
              {todo.text}
            </span>

            <button
              onClick={() =>
                toggleComplete(index)
              }
            >
              Complete
            </button>

            <button
              onClick={() =>
                deleteTodo(index)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;