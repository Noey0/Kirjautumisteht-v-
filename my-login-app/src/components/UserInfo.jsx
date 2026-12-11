import { useAuth } from "../context/AuthContext";

function UserInfo() {
  const { state, dispatch } = useAuth();

  const handleLogout = async () => {
    try {
      const response = await fetch("/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      dispatch({
        type: "LOGOUT",
      });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!state.isLoggedIn) {
    return null;
  }

  return (
    <div>
      <h2>Tervetuloa, {state.user}!</h2>

      <button onClick={handleLogout}>Kirjaudu ulos</button>
    </div>
  );
}

export default UserInfo;
