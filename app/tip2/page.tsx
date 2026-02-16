"use client";

import { useState } from "react";

interface BillFormProps {
  bill: string;
  setBill: (value: string) => void;
}

const BillForm = ({ bill, setBill }: BillFormProps) => {
  return (
    <div>
      <label className="block font-semibold mb-2">Bill Amount</label>
      <input
        type="number"
        placeholder="Enter bill..."
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        className="w-full p-3 rounded-lg border border-gray-300"
      />
    </div>
  );
};

interface HandleTipProps {
  tipPercent: number;
  setTipPercent: (value: number) => void;
}

const HandleTip = ({ tipPercent, setTipPercent }: HandleTipProps) => {
 
  const handleClick = () => {
    setTipPercent(tipPercent + 5);
  };

  return (
    <button
      onClick={handleClick}
      className="w-[140px] py-3 rounded-xl bg-pink-500 text-white font-bold"
    >
      Tip {tipPercent}%
    </button>
  );
};

interface ShowSummaryProps {
  tipTotal: number;
  billTotal: number;
}

const ShowSummary = ({ tipTotal, billTotal }: ShowSummaryProps) => {
  return (
    <div className="mt-6 space-y-3">
      <p className="text-lg font-bold">
        Tip Total: ${tipTotal.toFixed(2)}
      </p>
      <p className="text-lg font-bold">
        Bill Total: ${billTotal.toFixed(2)}
      </p>
    </div>
  );
};

export default function Tip2Page() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(0);

  const billValue = Number(bill);

  const tipTotal = (billValue * tipPercent) / 100;

  const billTotal = billValue + tipTotal;

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      <div className="w-[500px] p-8 rounded-3xl shadow-xl bg-white">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Tip Calculator Version 2
        </h1>

    
        <BillForm bill={bill} setBill={setBill} />

 
        <div className="mt-6 text-center">
          <HandleTip
            tipPercent={tipPercent}
            setTipPercent={setTipPercent}
          />
        </div>

   
        <ShowSummary tipTotal={tipTotal} billTotal={billTotal} />
      </div>
    </div>
  );
}
