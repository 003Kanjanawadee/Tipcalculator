"use client";

import { useState } from "react";

export default function Home() {
  const [bill, setBill] = useState("");
  const [people, setPeople] = useState("");
  const [tipPercent] = useState(5);

  const [tipPerPerson, setTipPerPerson] = useState(0);
  const [totalPerPerson, setTotalPerPerson] = useState(0);

  // Calculate
  const handleCalculate = () => {
    const billValue = Number(bill);
    const peopleValue = people === "" ? 1 : Number(people);

    if (!billValue || peopleValue <= 0) {
      setTipPerPerson(0);
      setTotalPerPerson(0);
      return;
    }

    const tipTotal = (billValue * tipPercent) / 100;
    const tipEach = tipTotal / peopleValue;
    const totalEach = (billValue + tipTotal) / peopleValue;

    setTipPerPerson(tipEach);
    setTotalPerPerson(totalEach);
  };

  // Reset
  const handleReset = () => {
    setBill("");
    setPeople("");
    setTipPerPerson(0);
    setTotalPerPerson(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      {/* MAIN CARD */}
      <div className="w-[900px] rounded-3xl shadow-2xl overflow-hidden bg-white">
        {/* HEADER */}
        <div className="bg-pink-200 py-6 text-center font-bold text-xl">
          My Tip Calculator
        </div>

        {/* BODY */}
        <div className="grid grid-cols-2">
          {/* LEFT SIDE */}
          <div className="p-10 bg-white">
            {/* Bill */}
            <label className="block font-semibold mb-2">Bill Amount</label>
            <input
              type="number"
              placeholder="Enter bill..."
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
            />

            {/* Tip Percentage */}
            <div className="mt-8">
              <p className="font-semibold mb-3">Tip Percentage</p>

              {/* ONLY 5% */}
              <button className="w-[100px] py-3 rounded-xl bg-pink-500 text-white font-bold shadow-md">
                5%
              </button>
            </div>

            {/* Split Bill */}
            <div className="mt-8 flex items-center gap-2">
              <input type="checkbox" defaultChecked />
              <span className="text-sm text-gray-600">Split the bill</span>
            </div>

            {/* People */}
            <div className="mt-4">
              <label className="block text-sm font-semibold mb-2">
                Number of People
              </label>

              <input
                type="number"
                placeholder="1"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
              />
            </div>

            {/* Calculate */}
            <button
              onClick={handleCalculate}
              className="mt-8 w-full py-4 rounded-xl border-2 border-pink-500 text-pink-600 font-bold hover:bg-pink-500 hover:text-white transition"
            >
              Calculate
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="p-10 bg-pink-200 flex flex-col gap-6">
            {/* Tip per person */}
            <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
              <p className="font-semibold text-gray-700">Tip / person</p>
              <p className="text-2xl font-bold text-pink-600">
                ${tipPerPerson.toFixed(2)}
              </p>
            </div>

            {/* Total per person */}
            <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
              <p className="font-semibold text-gray-700">Total / person</p>
              <p className="text-2xl font-bold text-pink-600">
                ${totalPerPerson.toFixed(2)}
              </p>
            </div>

            {/* Reset */}
            <button
              onClick={handleReset}
              className="mt-auto w-full py-4 rounded-xl bg-white font-bold text-pink-600 hover:bg-pink-500 hover:text-white transition"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
