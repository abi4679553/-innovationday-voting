import React, { useState } from "react";
import Login from "./components/Login";
import Voting from "./components/Voting";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? <Voting user={user} /> : <Login setUser={setUser} />}
    </div>
  );
}

export default App;
