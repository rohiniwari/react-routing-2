
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function TodoDetails() {
  const { todoId } = useParams();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch todo");
        return res.json();
      })
      .then(data => setTodo(data))
      .catch(err => setError(err.message));
  }, [todoId]);

  if (error) return <p className="page">Error: {error}</p>;
  if (!todo) return <p className="page">Loading...</p>;

  return (
    <div className="page">
      <h2>Todo Details</h2>
      <p>ID: {todo.id}</p>
      <p>Title: {todo.title}</p>
      <p>Status: {todo.completed ? "Completed" : "Not Completed"}</p>
    </div>
  );
}
