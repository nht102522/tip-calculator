import { useState } from "react";

export default function App() {
  const [bill, setBill] = useState(0);
  const [tip1, setTip1] = useState(0);
  const [tip2, setTip2] = useState(0);

  const tip = Math.round(bill * ((0.5 * (tip1 + tip2)) / 100));
  const total = bill + tip;

  function handleResetBtn() {
    setBill(0);
    setTip1(0);
    setTip2(0);
  }

  return (
    <div className="mt-10 mx-10">
      <Bill bill={bill} setBill={setBill} />
      <Tip tip={tip1} setTip={setTip1} payer={"you"} />
      <Tip tip={tip2} setTip={setTip2} payer={"friend"} />
      <Output total={total} bill={bill} tip={tip} />
      <Reset onHandleResetBtn={handleResetBtn} />
    </div>
  );
}

function Bill({ bill, setBill }) {
  return (
    <div className="my-3">
      <label htmlFor="input" className="font-medium text-lg">
        How much was the bill?💵
      </label>
      <input
        id="input"
        type="text"
        className="border border-black rounded ml-3 h-8 px-2"
        value={bill}
        onChange={(e) => setBill(e.target.value ? Number(e.target.value) : 0)}
      />
    </div>
  );
}
function Tip({ tip, setTip, payer }) {
  console.log(payer);
  return (
    <div className="my-3">
      <label htmlFor="tip" className="font-medium text-lg">
        {`How did ${payer === "you" ? "you" : "your friend"} like the service?`}
      </label>
      <select
        id="tip"
        className="border border-black rounded ml-3 h-8 px-2"
        value={tip}
        onChange={(e) => setTip(Number(e.target.value))}
      >
        <option value={0}>Dissatisfied(0%)</option>
        <option value={5}>It was okay(5%)</option>
        <option value={10}>It was good(10%)</option>
        <option value={20}>Absolutely amazing(20%)</option>
      </select>
    </div>
  );
}
function Output({ total, bill, tip }) {
  return (
    <div className={`mt-10 ${bill === 0 ? "hidden" : ""}`}>
      <p className="text-2xl font-bold">{`You pay $${total} ($${bill} + $${tip})`}</p>
    </div>
  );
}
function Reset({ onHandleResetBtn }) {
  return (
    <button
      className="text-lg font-semibold py-3 px-5 bg-green-300 rounded-2xl mt-5 hover:bg-green-500"
      onClick={onHandleResetBtn}
    >
      Reset
    </button>
  );
}
