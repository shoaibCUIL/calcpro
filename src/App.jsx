import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [locked, setLocked] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const handleClick = (val) => {
    if (locked) return;
    setInput((prev) => prev + val);
  };

  const calculate = () => {
    setLocked(true);
  };

  const clear = () => {
    setInput("");
    setLocked(false);
    setShowPayment(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
      
      <div className="bg-white rounded-2xl shadow-xl p-5 w-80 relative">

        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <h1 className="font-bold text-lg">CalcPro</h1>
          <span className="text-xs text-red-500 font-semibold">FREE PLAN</span>
        </div>

        {/* Display */}
        <div className="bg-gray-900 text-white p-4 rounded-lg flex justify-between items-center mb-4">
          <span className="text-lg">{input || "0"} =</span>
          <span className="text-xl">{locked ? "🔒" : "?"}</span>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn) => (
            <button
              key={btn}
              onClick={() => btn === "=" ? calculate() : handleClick(btn)}
              className="bg-gray-100 hover:bg-gray-200 p-3 rounded-lg font-semibold"
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Paywall */}
        {locked && (
          <div className="bg-gray-50 p-3 rounded-lg border text-center">

            <p className="text-sm mb-1">🔒 Unlock your result</p>
            <p className="text-xs text-gray-500 mb-3">
              You’ve used your 0 free calculations this month.
            </p>

            {/* Pricing Plans */}
            <div className="grid grid-cols-3 gap-2 text-xs mb-3">
              
              {/* Basic */}
              <div className="border p-2 rounded-lg">
                <p className="font-bold">$4</p>
                <p>10 calcs</p>
              </div>

              {/* Pro */}
              <div className="border p-2 rounded-lg bg-indigo-100">
                <p className="font-bold">$15</p>
                <p>Unlimited</p>
              </div>

              {/* Team */}
              <div className="border p-2 rounded-lg">
                <p className="font-bold">$50</p>
                <p>Team Plan</p>
              </div>

            </div>

            <button
              onClick={() => setShowPayment(true)}
              className="bg-indigo-500 text-white w-full p-2 rounded-lg font-semibold"
            >
              Upgrade to see {input || "2+2"}
            </button>

            <p className="text-[10px] text-gray-400 mt-2">
              Free plan: 0 calculations/month
            </p>
          </div>
        )}

        {/* Reset */}
        <button
          onClick={clear}
          className="w-full mt-3 bg-gray-800 text-white p-2 rounded-lg"
        >
          Reset
        </button>

        {/* Fake Payment Modal */}
        {showPayment && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-2xl">
            <div className="bg-white p-5 rounded-xl w-72 shadow-xl text-center">

              <h2 className="font-bold text-lg mb-2">Upgrade Plan 💳</h2>
              <p className="text-sm text-gray-500 mb-4">
                Choose your plan wisely 😄
              </p>

              <button
                onClick={() => alert("😂 Nice try. Math is still locked.")}
                className="bg-green-500 text-white w-full p-2 rounded-lg font-semibold mb-2"
              >
                Pay Now
              </button>

              <button
                onClick={() => setShowPayment(false)}
                className="text-xs text-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}