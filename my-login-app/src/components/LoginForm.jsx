import { useAuth } from "../context/AuthContext";

function LoginForm() {
  const { state, dispatch } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "LOGIN",
    });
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
        />
      </div>

      <button type="submit">Kirjaudu</button>
    </form>
  );
}

export default LoginForm;
