import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  username: "",
  password: "",
  user: null,
  isLoggedIn: false,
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

    case "LOGIN":
      return {
        ...state,
        user: state.username,
        isLoggedIn: true,
      };

    case "LOGOUT":
      return {
        ...state,
        username: "",
        password: "",
        user: null,
        isLoggedIn: false,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
