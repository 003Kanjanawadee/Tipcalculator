"use client";

import { useState } from "react";

function BillInput({
  bill,
  setBill,
}: {
  bill: string;
  setBill: (value: string) => void;
}) {
  return (
    <div>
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
    </div>
  );
}

function CalculateButton({ onCalculate }: { onCalculate: () => void }) {
  return (
    <button
      onClick={onCalculate}
      className="w-full mt-6 p-3 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600"
    >
      Calculate 5%
    </button>
  );
}

function ResultBox({ tip, total }: { tip: number; total: number }) {
  return (
    <div className="mt-6 space-y-3 text-lg">
      <p className="text-pink-700">
        Tip Total:{" "}
        <span className="font-bold text-pink-600">{tip.toFixed(2)}</span>
      </p>

      <p className="text-pink-700">
        Bill Total:{" "}
        <span className="font-bold text-pink-600">{total.toFixed(2)}</span>
      </p>
    </div>
  );
}

export default function Tip2Page() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(0);
  const [total, setTotal] = useState(0);

  const calculateTip = () => {
    const billNumber = Number(bill);
    const tipValue = billNumber * 0.05;
    setTip(tipValue);
    setTotal(billNumber + tipValue);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px]">
        <h1 className="text-2xl font-bold text-pink-600 text-center mb-6">
          Tip Calculator (Tip2)
        </h1>

        <BillInput bill={bill} setBill={setBill} />

        <CalculateButton onCalculate={calculateTip} />

        <ResultBox tip={tip} total={total} />
      </div>
    </div>
  );
}
