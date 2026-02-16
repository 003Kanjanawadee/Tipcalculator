"use client";

import { useState } from "react";




function BillInput({
  bill,
  setBill,
}: {
  bill: number;
  setBill: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-6 mb-10">
      <h2 className="text-6xl font-bold">bill</h2>

      <input
        type="number"
        value={bill}
        className="w-[300px] h-[70px] bg-yellow-400 text-center text-3xl font-bold outline-none"
        onChange={(e) => setBill(Number(e.target.value))}
      />
    </div>
  );
}

// Tip Button Component
function TipButton({
  percent,
  setTipPercent,
}: {
  percent: number;
  setTipPercent: (value: number) => void;
}) {
  return (
    <button
      onClick={() => setTipPercent(percent)}
      className="w-[160px] h-[100px] bg-sky-200 hover:bg-blue-300 text-2xl font-bold mb-10"
    >
      {percent}%
    </button>
  );
}


function ResultBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-5xl font-bold">{label}</h2>

      <div className="w-[280px] h-[80px] bg-pink-200 flex items-center justify-center text-5xl font-bold">
        {value.toFixed(0)}
      </div>
    </div>
  );
}



export default function Tip2Page() {
  const [bill, setBill] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);


  const tipTotal = (bill * tipPercent) / 100;
  const billTotal = bill + tipTotal;

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-[900px] p-10">

        <h1 className="text-4xl font-bold text-blue-600 text-center mb-10">
          Tip Calculator Tip2
        </h1>


        <div className="grid grid-cols-2 gap-10">
    
          <div>

            <BillInput bill={bill} setBill={setBill} />

       
            <h2 className="text-6xl font-bold mb-6">Tip</h2>

    
            <TipButton percent={5} setTipPercent={setTipPercent} />

      
            <button className="w-[400px] h-[90px] bg-teal-200 text-3xl font-bold">
              Calculate
            </button>
          </div>

          <div className="space-y-10">
            <ResultBox label="Tip Total" value={tipTotal} />
            <ResultBox label="Bill Total" value={billTotal} />
          </div>
        </div>
      </div>
    </div>
  );
}
