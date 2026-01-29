import React from "react";

function FaceScan({ user, onNext }) {
  const handleVerify = () => {
    // demo → always true
    alert("Face Verified ✅");
    onNext();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Face Verification</h2>
        <p className="mb-3">Scan your face to verify</p>
        <button onClick={handleVerify} className="w-full bg-green-600 text-white py-2 rounded-lg">Next</button>
      </div>
    </div>
  );
}

export default FaceScan;
