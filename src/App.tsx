import { NavLink, Outlet } from 'react-router-dom'
import './App.css'

export function App() {
  return (
    <>
      <header>
        <NavLink to="/">Flashcards Prépa</NavLink>
        <nav aria-label="Navigation principale">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/matieres">Matières</NavLink>
          <NavLink to="/cartes">Cartes</NavLink>
          <NavLink to="/revisions">Révisions</NavLink>
          <NavLink to="/statistiques">Statistiques</NavLink>
          <NavLink to="/connexion">Connexion</NavLink>
        </nav>
      </header>
      <Outlet />
    </>
  )
}
