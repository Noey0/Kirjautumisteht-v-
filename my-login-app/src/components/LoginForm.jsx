import { useAuth } from "../context/AuthContext";

function LoginForm() {
  const { state, dispatch } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch({
      type: "LOGIN_ERROR",
      payload: "",
    });

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: state.username,
          password: state.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        dispatch({
          type: "LOGIN_ERROR",
          payload: data.message || "Kirjautuminen epäonnistui",
        });

        return;
      }

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: data.user.username,
      });
    } catch (error) {
      dispatch({
        type: "LOGIN_ERROR",
        payload: "Palvelimeen ei saatu yhteyttä.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="username">Käyttäjätunnus</label>

        <input
          id="username"
          type="text"
          value={state.username}
          onChange={(e) =>
            dispatch({
              type: "SET_USERNAME",
              payload: e.target.value,
            })
          }
          required
        />
      </div>

      <div>
        <label htmlFor="password">Salasana</label>

        <input
          id="password"
          type="password"
          value={state.password}
          onChange={(e) =>
            dispatch({
              type: "SET_PASSWORD",
              payload: e.target.value,
            })
          }
          required
        />
      </div>

      <button type="submit">Kirjaudu</button>

      {state.error && <p>{state.error}</p>}
    </form>
  );
}

export default LoginForm;
