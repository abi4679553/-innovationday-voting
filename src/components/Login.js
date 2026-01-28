import React, { useState, useEffect } from "react";

function Login({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    voterId: "",
    pincode: "",
    district: "",
    state: "",
    taluk: "",
  });

  useEffect(() => {
    // prevent multiple login attempt if currentUser exists
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      alert("You are already logged in. Voting page will open.");
      setUser(currentUser);
    }
  }, [setUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    const { name, voterId, pincode, district, state, taluk } = form;
    if (!name || !voterId || !pincode || !district || !state || !taluk) {
      alert("Please fill all fields");
      return;
    }
    if (pincode.length !== 6) {
      alert("Pincode must be 6 digits");
      return;
    }

    const votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || {};
    if (votedUsers[voterId]) {
      alert("This voter ID has already voted. Voting not allowed again.");
      return;
    }

    setUser(form);
    localStorage.setItem("currentUser", JSON.stringify(form));
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-start justify-center p-8">

      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-lg border-t-4 border-pink-300 mt-20"
           style={{ marginLeft: "50px" }}>

        <h2 className="text-3xl font-extrabold text-pink-700 mb-4 tracking-wide text-left">
          🗳️ Online Voting
        </h2>
        <p className="text-pink-600 mb-6 text-left font-medium">
          Enter your voter details
        </p>

        {["name", "voterId", "pincode", "district", "state", "taluk"].map(
          (field) => (
            <input
              key={field}
              type={field === "pincode" ? "number" : "text"}
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="w-full p-3 mb-4 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-pink-400 font-semibold tracking-wide"
              onChange={handleChange}
            />
          )
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-pink-400 text-white py-3 rounded-xl font-bold text-lg hover:bg-pink-500 transition mt-4"
        >
          Login & Vote
        </button>

        <p className="text-xs text-pink-500 mt-3">
          One Voter ID → One Vote Only
        </p>
      </div>
    </div>
  );
}

export default Login;
