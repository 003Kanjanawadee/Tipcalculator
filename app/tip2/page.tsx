"use client";

import { useState } from "react";

export default function Tip2Page() {
  const [bill, setBill] = useState("");

  const billNumber = Number(bill);
  const tip = billNumber * 0.05;
  const total = billNumber + tip;

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px]">
        <h1 className="text-2xl font-bold text-pink-600 text-center mb-6">
          Tip Calculator (5%)
        </h1>

        <label className="block text-pink-700 font-medium mb-2">
          Bill Amount
        </label>
        <input
          type="number"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="Enter bill..."
          className="w-full p-3 border border-pink-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <div className="mt-6 space-y-3 text-lg">
          <p className="text-pink-700">
            Tip (5%):{" "}
            <span className="font-bold text-pink-600">
              {bill ? tip.toFixed(2) : "0.00"}
            </span>
          </p>

          <p className="text-pink-700">
            Total:{" "}
            <span className="font-bold text-pink-600">
              {bill ? total.toFixed(2) : "0.00"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
