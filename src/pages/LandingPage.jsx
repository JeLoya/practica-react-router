import { Link } from "react-router";

const beneficios = [
  { id: 1, titulo: "Rápido", descripcion: "Navegación SPA sin recargar la página." },
  { id: 2, titulo: "Controlado", descripcion: "Formularios y estados claros con React." },
  { id: 3, titulo: "Organizado", descripcion: "Gestiona tus pendientes en tiempo real." },
];

export default function LandingPage() {
  return (
    <div>
      <header>
        <nav>
          <Link to="/login">Iniciar Sesión</Link>
        </nav>
      </header>

      <main>
        <h1>Bienvenido</h1>
        <ul>
          {beneficios.map((item) => (
            <li key={item.id}>
              <h3>{item.titulo}</h3>
              <p>{item.descripcion}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}