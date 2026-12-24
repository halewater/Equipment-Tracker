import { useEffect, useState } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import api from "./api";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

const theme = createTheme({
  palette: {
    primary: { main: "#1D5FE0" },
    background: { default: "#F8F9FB" },
  },
  typography: {
    fontFamily: "Helvetica, Arial, sans-serif",
    button: { textTransform: "none" },
  },
  shape: { borderRadius: 8 },
});

function App() {
  const [loggedIn, setLoggedIn] = useState(null);

  useEffect(() => {
    api
      .get("/me")
      .then((response) => setLoggedIn(response.data.loggedIn))
      .catch(() => setLoggedIn(false));
  }, []);

  async function logout() {
    try {
      await api.post("/logout");
      setLoggedIn(false);
    } catch (error) {
      window.alert("Could not log out. Please try again.");
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {loggedIn && (
        <Dashboard onLogout={logout} onSessionEnd={() => setLoggedIn(false)} />
      )}
      {loggedIn === false && <Login onLogin={() => setLoggedIn(true)} />}
    </ThemeProvider>
  );
}

export default App;
