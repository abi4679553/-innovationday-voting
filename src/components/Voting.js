import React, { useState, useEffect } from "react";

function Voting({ user }) {
  const [selected, setSelected] = useState("");
  const [done, setDone] = useState(false);

  useEffect(()=>{
    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || {};
    if(votedUsers[user.aadhaar]){
      setDone(true);
      setSelected(votedUsers[user.aadhaar]);
    }
  }, [user]);

  const handleVote = () => {
    if(!selected) return alert("Select a candidate");
    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || {};
    votedUsers[user.aadhaar] = selected;
    localStorage.setItem("votedUsers",JSON.stringify(votedUsers));
    setDone(true);
    alert("Vote Submitted ✅");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-50 p-6">
      <h2 className="text-3xl font-bold text-purple-700 mb-4">Vote</h2>
      <p className="mb-4 font-semibold">Welcome, {user.name}</p>
      <div className="flex flex-col gap-3 w-full max-w-md">
        {["Candidate A","Candidate B","Candidate C"].map(c=>(
          <label key={c} className="bg-white p-4 rounded-lg shadow-md flex items-center gap-3">
            <input type="radio" value={c} checked={selected===c} onChange={e=>setSelected(e.target.value)} disabled={done}/>
            <span>{c}</span>
          </label>
        ))}
      </div>
      {!done && <button onClick={handleVote} className="mt-4 bg-purple-600 text-white py-2 px-6 rounded-lg">Submit Vote</button>}
      {done && <p className="mt-4 text-green-700 font-bold">You have already voted ✅</p>}
    </div>
  );
}

export default Voting;
