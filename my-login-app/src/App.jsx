import { AuthProvider, useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import UserInfo from "./components/UserInfo";

function AppContent() {
  const { state } = useAuth();

  return (
    <>
      <Header />

      {!state.isLoggedIn && <LoginForm />}

      {state.isLoggedIn && <UserInfo />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
