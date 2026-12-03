import { useState } from "react";
import { useNavigate } from "react-router";

export default function Dashboard() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleAgregar(e) {
    e.preventDefault();
    if (titulo.trim() === "") {
      setError("Escribe una tarea antes de agregar.");
      return;
    }

    const nuevaTarea = { id: Date.now(), texto: titulo.trim() };
    setTareas([...tareas, nuevaTarea]);
    setTitulo("");
    setError("");
  }

  function handleEliminar(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  return (
    <div>
      <header>
        <h1>Dashboard</h1>
        <button onClick={() => navigate("/login")}>Cerrar sesión</button>
      </header>

      <p>Total de tareas registradas: <strong>{tareas.length}</strong></p>

      <form onSubmit={handleAgregar}>
        <label htmlFor="tarea">Nueva tarea</label>
        <input
          id="tarea"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>
      {error && <p>{error}</p>}

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            <span>{tarea.texto}</span>
            <button onClick={() => handleEliminar(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}