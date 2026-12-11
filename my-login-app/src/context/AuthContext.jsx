import { createContext, useContext, useEffect, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  username: "",
  password: "",
  user: null,
  isLoggedIn: false,
  error: "",
};

function authReducer(state, action) {
  switch (action.type) {
    case "SET_USERNAME":
      return {
        ...state,
        username: action.payload,
      };

    case "SET_PASSWORD":
      return {
        ...state,
        password: action.payload,
      };

    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isLoggedIn: true,
        password: "",
        error: "",
      };

    case "LOGIN_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    case "LOGOUT":
      return {
        ...initialState,
      };

    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    fetch("/me", {
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Not logged in");
        }

        return response.json();
      })
      .then((data) => {
        if (data.loggedIn && data.user) {
          dispatch({
            type: "LOGIN_SUCCESS",
            payload: data.user.username,
          });
        }
      })
      .catch(() => {
        // User is not logged in.
      });
  }, []);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
