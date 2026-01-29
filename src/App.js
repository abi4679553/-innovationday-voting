import React, { useState } from "react";
import Login from "./components/Login";
import UploadVoterID from "./components/Uploadvoterid";
import FaceScan from "./components/Facescan";
import Voting from "./components/Voting";

function App() {
  const [user, setUser] = useState(null);
  const [step, setStep] = useState(1); // step control

  return (
    <>
      {step === 1 && <Login setUser={setUser} onNext={()=>setStep(2)} />}
      {step === 2 && user && <UploadVoterID user={user} onNext={()=>setStep(3)} />}
      {step === 3 && user && <FaceScan user={user} onNext={()=>setStep(4)} />}
      {step === 4 && user && <Voting user={user} />}
    </>
  );
}

export default App;
