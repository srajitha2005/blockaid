import React, { useState, useEffect } from "react";

const PriorityDonations = () => {
  const [candidates, setCandidates] = useState([]);

  // Fetch KYC JSON from backend
  const fetchCandidates = async () => {
    try {
      const res = await fetch("http://localhost:3001/kyc");
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      // Sort by priority logic: lower family_income + caste priority
      const castePriority = { SC: 3, ST: 2, OBC: 1, General: 0 };
      const sorted = data.sort(
        (a, b) =>
          castePriority[b.caste] - castePriority[a.caste] ||
          a.family_income - b.family_income
      );
      setCandidates(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-black">
        Priority Donations
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates.map((c) => (
          <div
            key={c.bId}
            className="bg-white rounded-xl shadow-md p-6 border border-gray-300"
          >
            <h2 className="text-xl font-bold text-black">{c.name}</h2>
            <p className="text-black">Caste: {c.caste}</p>
            <p className="text-black">Family Income: ₹{c.family_income}</p>
            <p className="text-black">Family Members: {c.family_members}</p>
            <p className="text-black">
              Wallet: <span className="break-all">{c.wallet}</span>
            </p>
            <p className="text-black font-semibold mt-2">
              Priority:{" "}
              {c.family_income <= 3000
                ? "High"
                : c.family_income <= 8000
                ? "Medium"
                : "Low"}
            </p>
            <button
              className="mt-4 w-full py-2 bg-green-600 text-white rounded-lg"
              onClick={() => alert(`Donate to ${c.name} at ${c.wallet}`)}
            >
              Donate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriorityDonations;
