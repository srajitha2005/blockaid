import React, { useState, useEffect } from "react";
import Web3 from "web3";
import { createClient } from '@supabase/supabase-js';

// ------------------ Supabase Configuration ------------------
const supabaseUrl = "https://teberpnsmlzmhsyuqftt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRlYmVycG5zbWx6bWhzeXVxZnR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5OTI5OTksImV4cCI6MjA3NDU2ODk5OX0.ouZhq-U45c-ZDeIvXq8cuHjEcBeN5zCtT68CRcG4fXQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// ------------------ Web3 / Ganache Configuration ------------------
const web3Provider = "http://127.0.0.1:7545"; // Ganache local
const web3 = new Web3(web3Provider);

const DEFAULT_SENDER = "0xE7022f529cC57b2E579c700A3831BdeeCD64cd7F";
const DEFAULT_RECIPIENT = "0x0555e2CDe1883334De2Bc4Da7dB5d5A9594280a5";

const Donation = () => {
  const [sender, setSender] = useState(DEFAULT_SENDER);
  const [privateKey, setPrivateKey] = useState("");
  const [recipient, setRecipient] = useState(DEFAULT_RECIPIENT);
  const [amount, setAmount] = useState("");
  const [transactionHash, setTransactionHash] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [applications, setApplications] = useState([]);

  const contractABI = [
    {
      inputs: [{ internalType: "address payable", name: "recipient", type: "address" }],
      name: "transferFunds",
      outputs: [],
      stateMutability: "payable",
      type: "function",
    },
    {
      anonymous: false,
      inputs: [
        { indexed: true, internalType: "address", name: "from", type: "address" },
        { indexed: true, internalType: "address", name: "to", type: "address" },
        { indexed: false, internalType: "uint256", name: "amount", type: "uint256" },
      ],
      name: "TransferFunds",
      type: "event",
    },
  ];

  const contractAddress = "0xd9145CCE52D386f254917e481eB44e9943F39138";

  // Fetch applied scholarships from Supabase
  const fetchApplications = async () => {
    const { data, error } = await supabase
      .from('scholarship_details')
      .select('*');

    if (error) {
      console.error("Error fetching applications:", error);
    } else {
      // Sort by GPA descending (high priority first)
      const sortedData = data.sort((a, b) => b.gpa - a.gpa);
      setApplications(sortedData);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const transferFunds = async (recipientAddress, donationAmount) => {
    if (!sender || !privateKey || !recipientAddress || !donationAmount) {
      alert("Please fill all fields!");
      return;
    }

    try {
      setIsProcessing(true);

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const nonce = await web3.eth.getTransactionCount(sender, "latest");
      const txData = contract.methods.transferFunds(recipientAddress).encodeABI();

      const tx = {
        from: sender,
        to: contractAddress,
        value: web3.utils.toWei(donationAmount.toString(), "ether"),
        gas: 3000000,
        gasPrice: web3.utils.toWei("20", "gwei"),
        nonce: nonce,
        data: txData,
      };

      const signedTx = await web3.eth.accounts.signTransaction(tx, privateKey);
      const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);

      setTransactionHash(receipt.transactionHash);
      alert(`Transaction successful! Hash: ${receipt.transactionHash}`);

      // Insert transaction into Supabase
      const { data, error } = await supabase
        .from('transactions')
        .insert([{
          id: receipt.transactionHash.slice(0, 10),
          type: 'donation',
          donor: sender,
          beneficiary: recipientAddress,
          amount: parseFloat(donationAmount),
          date: new Date().toISOString(),
          status: 'completed',
          txhash: receipt.transactionHash,
        }]);

      if (error) console.error("Supabase insert error:", error);
      else console.log("Transaction stored in Supabase:", data);

      setPrivateKey("");
      setAmount("");
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Transaction failed: " + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-black">BlockAid Donation & Applications</h1>

      {/* Donation Form */}
      <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4 text-black">Send Donation (ETH)</h2>
        <input
          type="text"
          placeholder="Sender Address"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg text-black"
        />
        <input
          type="text"
          placeholder="Sender Private Key"
          value={privateKey}
          onChange={(e) => setPrivateKey(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg text-black"
        />
        <input
          type="text"
          placeholder="Recipient Address"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg text-black"
        />
        <input
          type="number"
          placeholder="Amount (ETH)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg text-black"
        />
        <button
          onClick={() => transferFunds(recipient, amount)}
          disabled={isProcessing}
          className="w-full py-2 bg-green-500 text-black rounded-lg mb-4"
        >
          {isProcessing ? "Processing..." : "Transfer Funds"}
        </button>
        {transactionHash && (
          <p className="text-sm text-black break-all">Transaction Hash: {transactionHash}</p>
        )}
      </div>

      {/* Applied Scholarships Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.length === 0 ? (
          <p className="text-black text-center">No applications found.</p>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="bg-white shadow-md rounded-lg p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-1 text-black">{app.name}</h3>
                <p className="text-black mb-1"><strong>Email:</strong> {app.email}</p>
                <p className="text-black mb-1"><strong>University:</strong> {app.university}</p>
                <p className="text-black mb-1"><strong>Major:</strong> {app.major}</p>
                <p className="text-black mb-1"><strong>Year:</strong> {app.year}</p>
                <p className="text-black mb-1"><strong>GPA:</strong> {app.gpa}</p>
                <p className="text-black mb-1"><strong>Applied On:</strong> {new Date(app.created_at).toLocaleDateString()}</p>
              </div>
              <button
                onClick={() => {
                  const donationAmount = prompt(`Enter ETH amount to donate to ${app.name}:`);
                  if (donationAmount) transferFunds(app.email, donationAmount);
                }}
                className="mt-3 py-2 bg-yellow-400 text-black rounded-lg font-semibold"
              >
                Donate Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Donation;
