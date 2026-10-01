import { useAuth } from "../context/AuthContext";

function Header() {
  const { state } = useAuth();

  return (
    <header>
      <h1>Kirjautumissovellus</h1>

      {state.isLoggedIn && <p>Kirjautunut käyttäjä: {state.user}</p>}
    </header>
  );
}

export default Header;
