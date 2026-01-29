import React, { useState } from "react";

function Login({ setUser, onNext }) {
  const [form, setForm] = useState({
    name:"", aadhaar:"", state:"", district:"", ward:""
  });

  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});

  const handleLogin = () => {
    const {name,aadhaar,state,district,ward} = form;
    if(!name || !aadhaar || !state || !district || !ward) return alert("Fill all fields");
    setUser(form);
    localStorage.setItem("currentUser",JSON.stringify(form));
    onNext();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-pink-700 mb-4">Login</h2>
        {["name","aadhaar","state","district","ward"].map(f=>(
          <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
            className="w-full p-3 mb-3 border rounded-lg" onChange={handleChange} />
        ))}
        <button onClick={handleLogin} className="w-full bg-pink-600 text-white py-3 rounded-lg mt-3">Next</button>
      </div>
    </div>
  );
}

export default Login;
