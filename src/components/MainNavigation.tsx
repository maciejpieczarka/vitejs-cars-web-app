import { NavLink, useNavigate } from 'react-router';
import { useCarUiStore } from '../store/useCarUiStore';
import { useAuthStore } from '../store/useAuthStore';

export default function MainNavigation() {
  const navigate = useNavigate();

  //auth hooks
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const favoriteCount = useCarUiStore(state =>
    user ? (state.favoriteCarIdsByUser[user.id] ?? []).length : 0
  );

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="flex items-center gap-4">
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? 'active' : undefined)}
      >
        Strona główna
      </NavLink>

      {user && (
        <>
          <NavLink
            to="/cars"
            end
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            Auta
          </NavLink>
          <NavLink
            to="/cars/new"
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            Dodaj auto
          </NavLink>
        </>
      )}

      <NavLink to="/about">O aplikacji</NavLink>

      {user ? (
        <>
          <span className="favorite-counter">Ulubione: {favoriteCount}</span>
          <span className="user-info">
            {user.userName}
            {' ('}
            {user.roles.join(', ')}
            {')'}
          </span>
          <button type="button" className="nav-button" onClick={handleLogout}>
            Wyloguj
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Logowanie</NavLink>
          <NavLink to="/register">Rejestracja</NavLink>
        </>
      )}
    </nav>
  );
}
