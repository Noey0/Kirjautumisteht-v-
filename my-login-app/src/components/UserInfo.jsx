import { useAuth } from "../context/AuthContext";

function UserInfo() {
  const { state, dispatch } = useAuth();

  if (!state.isLoggedIn) {
    return null;
  }

  return (
    <div>
      <h2>Tervetuloa, {state.user}!</h2>

      <button onClick={() => dispatch({ type: "LOGOUT" })}>
        Kirjaudu ulos
      </button>
    </div>
  );
}

export default UserInfo;
