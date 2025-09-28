import React, { useState, useRef, useEffect } from "react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am BlockAid Assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotResponse = (userText) => {
    const text = userText.toLowerCase();
    if (text.includes("donation")) {
      return "You can make donations via our platform by clicking the 'Donate' button on the homepage.";
    } else if (text.includes("scholarship")) {
      return "We offer various scholarships. Check the 'Scholarships' section to see eligibility and apply.";
    } else if (text.includes("blockaid")) {
      return "BlockAid is a blockchain-based charitable platform that helps people donate safely and track donations transparently.";
    } else if (text.includes("hello") || text.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else {
      return "Sorry, I can only help with donations, scholarships, and BlockAid platform information.";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const botMessage = {
      sender: "bot",
      text: getBotResponse(input),
    };
    setMessages((prev) => [...prev, botMessage]);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <div
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 w-14 h-14 bg-green-600 text-black rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-green-700 transition"
        >
          💬
        </div>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 w-96 bg-white shadow-xl rounded-xl p-4 flex flex-col h-[500px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-green-700">BlockAid Assistant</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-800 font-bold"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 p-2 bg-gray-100 rounded-lg shadow-inner">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start max-w-[80%] ${
                  msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shrink-0 ${
                    msg.sender === "user" ? "bg-green-500 ml-2" : "bg-gray-500 mr-2"
                  }`}
                >
                  {msg.sender === "user" ? "U" : "B"}
                </div>

                <div
                  className={`px-4 py-2 rounded-2xl break-words ${
                    msg.sender === "user" ? "bg-green-200" : "bg-gray-300"
                  } text-black`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="flex mt-4 space-x-2">
            <input
              type="text"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              onClick={handleSend}
              className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-2 rounded-2xl font-semibold"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
