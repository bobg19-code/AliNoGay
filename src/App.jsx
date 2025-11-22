import React, { useState, useEffect } from "react";
import Login from "./components/Login/Login.jsx";

import Chat from "./components/Chat/Chat.jsx";
import Register from "./Register/Register.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div>
      {!user ? (
        showRegister ? (
          <Register onRegister={() => setShowRegister(false)} />
        ) : (
          <Login onLogin={setUser} onShowRegister={() => setShowRegister(true)} />
        )
      ) : (
        <Chat currentUser={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}

export default App;
