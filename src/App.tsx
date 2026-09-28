import { NavLink, Outlet } from 'react-router-dom'
import './App.css'

export function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink
            to="/"
            className="brand-link"
            aria-label="Flashcards Prépa, accueil"
          >
            <span className="brand-mark" aria-hidden="true">
              FP
            </span>
            <span>Flashcards Prépa</span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Navigation principale">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              Accueil
            </NavLink>
            <NavLink
              to="/matieres"
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              Matières
            </NavLink>
            <NavLink
              to="/cartes"
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              Cartes
            </NavLink>
            <NavLink
              to="/revisions"
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              Révisions
            </NavLink>
            <NavLink
              to="/statistiques"
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              Statistiques
            </NavLink>
          </nav>

          <NavLink
            to="/connexion"
            className={({ isActive }) =>
              isActive ? 'login-link is-active' : 'login-link'
            }
          >
            Connexion
          </NavLink>
        </div>
      </header>

      <div className="route-content">
        <Outlet />
      </div>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'mobile-nav-link is-active' : 'mobile-nav-link'
          }
        >
          Accueil
        </NavLink>
        <NavLink
          to="/matieres"
          className={({ isActive }) =>
            isActive ? 'mobile-nav-link is-active' : 'mobile-nav-link'
          }
        >
          Matières
        </NavLink>
        <NavLink
          to="/cartes"
          className={({ isActive }) =>
            isActive ? 'mobile-nav-link is-active' : 'mobile-nav-link'
          }
        >
          Cartes
        </NavLink>
        <NavLink
          to="/revisions"
          className={({ isActive }) =>
            isActive ? 'mobile-nav-link is-active' : 'mobile-nav-link'
          }
        >
          Révisions
        </NavLink>
      </nav>
    </div>
  )
}
