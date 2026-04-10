"use client";
import Link from "next/link";
import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value: string) => {
    setInput((prev) => prev + value);
  };

  const clear = () => setInput("");

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+"
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-5 rounded-2xl shadow-2xl w-80">
        
        {/* Display */}
        <input
          value={input}
          readOnly
          className="w-full h-16 mb-4 text-right text-2xl px-3 rounded-lg bg-gray-700 text-white outline-none"
        />

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() =>
                btn === "=" ? calculate() : handleClick(btn)
              }
              className={`h-14 rounded-xl text-xl font-semibold transition 
              ${
                btn === "="
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : ["+","-","*","/"].includes(btn)
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "bg-gray-600 hover:bg-gray-500 text-white"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Clear Button */}
        <button
          onClick={clear}
          className="mt-4 w-full h-12 bg-red-500 hover:bg-red-600 text-white rounded-xl text-lg"
        >
          Clear
        </button>
      </div>
         <Link href="/" className="absolute top-5 left-5 text-white hover:underline">
              Go to TODO App
         </Link>
    </div>
  );
}