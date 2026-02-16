"use client";

import { useState } from "react";

export default function Tip1() {
  const [bill, setBill] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);

  const tipTotal = (bill * tipPercent) / 100;
  const billTotal = bill + tipTotal;

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-[900px] p-10">
        <h1 className="text-4xl font-bold text-blue-600 text-center mb-10">
          Tip Calculator
        </h1>

        <div className="grid grid-cols-2 gap-10">
          {/* LEFT */}
          <div>
            {/* Bill */}
            <div className="flex items-center gap-6 mb-10">
              <h2 className="text-6xl font-bold">bill</h2>

              <input
                type="number"
                className="w-[300px] h-[70px] bg-yellow-400 text-center text-3xl font-bold outline-none"
                onChange={(e) => setBill(Number(e.target.value))}
              />
            </div>

            {/* Tip */}
            <h2 className="text-6xl font-bold mb-6">Tip</h2>

            <button
              onClick={() => setTipPercent(5)}
              className="w-[160px] h-[100px] bg-sky-200 hover:bg-blue-300 text-2xl font-bold mb-10"
            >
              5%
            </button>

            {/* Calculate */}
            <button className="w-[400px] h-[90px] bg-teal-200 text-3xl font-bold">
              Calculate
            </button>
          </div>

          {/* RIGHT */}
          <div className="space-y-10">
            <div className="flex justify-between items-center">
              <h2 className="text-5xl font-bold">Tip Total</h2>
              <div className="w-[280px] h-[80px] bg-pink-200 flex items-center justify-center text-4xl font-bold">
                {tipTotal.toFixed(0)}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="text-5xl font-bold">Bill Total</h2>
              <div className="w-[280px] h-[80px] bg-pink-200 flex items-center justify-center text-5xl font-bold">
                {billTotal.toFixed(0)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
