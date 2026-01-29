import React, { useState } from "react";

function UploadVoterID({ user, onNext }) {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if(!file) return alert("Select a file!");
    localStorage.setItem(`${user.aadhaar}-voterID`, file.name);
    alert("Voter ID uploaded ✅");
    onNext();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 p-4">
      <div className="bg-white/90 p-8 rounded-3xl shadow-xl w-full max-w-md backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-pink-700 mb-4 text-center">Upload Voter ID</h2>
        <input type="file" accept="image/*" capture="environment" 
          className="mb-3" onChange={e => setFile(e.target.files[0])} />
        <button onClick={handleUpload} className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r from-pink-500 to-pink-500 hover:from-indigo-500 hover:to-blue-500 transition-all mt-3">
          Next
        </button>
      </div>
    </div>
  );
}

export default UploadVoterID;
