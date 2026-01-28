import React, { useState, useEffect } from "react";

function Voting({ user }) {
  const [selected, setSelected] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    // check if this voter already voted
    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || {};
    if (votedUsers[user.voterId]) {
      setDone(true);
      setSelected(votedUsers[user.voterId]);
    }
  }, [user]);

  const vote = () => {
    if (!selected) {
      alert("Select a candidate");
      return;
    }

    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || {};
    votedUsers[user.voterId] = selected;
    localStorage.setItem("votedUsers", JSON.stringify(votedUsers));
    setDone(true);
    alert("✅ Vote submitted successfully");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

      <h1 className="text-4xl font-bold text-pink-700 mb-4 text-center">
        🗳️ Online Voting
      </h1>
      <p className="text-lg text-gray-600 mb-8 text-center">
        Welcome, <span className="font-semibold">{user.name}</span>
      </p>

      <div className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        {["Candidate A", "Candidate B", "Candidate C"].map((c) => (
          <div
            key={c}
            className={`bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center transition transform ${
              selected === c ? "ring-4 ring-pink-300 scale-105" : ""
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">{c}</h2>
            <label className="flex items-center space-x-2 mt-2">
              <input
                type="radio"
                name="vote"
                value={c}
                checked={selected === c}
                onChange={(e) => setSelected(e.target.value)}
                className="w-5 h-5"
                disabled={done}
              />
              <span className="text-lg font-medium">{done && selected === c ? "✅ Selected" : "Select"}</span>
            </label>
          </div>
        ))}
      </div>

      {!done ? (
        <button
          onClick={vote}
          className="mt-10 bg-pink-600 text-white px-10 py-3 rounded-full font-bold hover:bg-pink-700 text-xl transition"
        >
          Submit Vote
        </button>
      ) : (
        <p className="mt-10 text-2xl text-green-700 font-semibold">
          ✅ You have already voted
        </p>
      )}
    </div>
  );
}

export default Voting;
