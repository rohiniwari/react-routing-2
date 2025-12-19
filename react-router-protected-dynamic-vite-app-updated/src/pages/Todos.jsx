
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch todos");
        return res.json();
      })
      .then(data => {
        setTodos(data.slice(0, 10));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (loading) return <p className="page">Loading todos...</p>;
  if (error) return <p className="page">Error: {error}</p>;

  return (
    <div className="page">
      <button onClick={logout}>Logout</button>
      <h2>Todos</h2>
      <div className="grid">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="card"
            onClick={() => navigate(`/todos/${todo.id}`)}
          >
            {todo.title}
          </div>
        ))}
      </div>
    </div>
  );
}
