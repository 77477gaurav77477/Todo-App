import { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Update from "./pages/Update";
import { Routes, Route } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Routes>
      <Route path="/" element={user ? <Home user={user} /> : <Login />} />

      <Route path="/Login" element={user ? <Home user={user} /> : <Login />} />
      <Route path="/Home" element={user ? <Home user={user} /> : <Login />} />
      <Route
        path="/SignUp"
        element={user ? <Home user={user} /> : <SignUp />}
      />
      <Route path="/Edit/:id" element={user ? <Update /> : <Login />} />
    </Routes>
  );
}

export default App;
