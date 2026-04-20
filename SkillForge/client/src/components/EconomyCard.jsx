import { useState } from "react";

export default function EconomyCard({
  credits,
  acoins,
  converting,
  buying,
  onConvert,
  onBuy,
}) {
  const [creditsToConvert, setCreditsToConvert] = useState(100);
  const [acoinsToBuy, setACoinsToBuy] = useState(5);

  const handleConvert = async (event) => {
    event.preventDefault();
    await onConvert(creditsToConvert);
  };

  const handleBuy = async (event) => {
    event.preventDefault();
    await onBuy(acoinsToBuy);
  };

  return (
    <section className="card-surface animate-rise p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Economy</p>
      <h3 className="font-display mt-2 text-2xl font-semibold text-slate-950">
        Credits into premium currency
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Earn credits by finishing tasks, convert them into ACoins, or simulate a premium
        purchase flow.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4">
          <p className="text-sm text-slate-500">Available credits</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-950">{credits}</p>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4">
          <p className="text-sm text-slate-500">Available ACoins</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-950">{acoins}</p>
        </div>
      </div>

      <form onSubmit={handleConvert} className="mt-6 rounded-[28px] border border-emerald-100 bg-emerald-50 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-emerald-800">Convert credits</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">100 credits = 1 ACoin</p>
          </div>
          <div className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-emerald-700">
            Rule
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="number"
            min="100"
            step="100"
            className="input-field"
            value={creditsToConvert}
            onChange={(event) => setCreditsToConvert(Number(event.target.value))}
          />
          <button type="submit" className="btn-primary sm:min-w-44" disabled={converting}>
            {converting ? "Converting..." : "Convert credits"}
          </button>
        </div>
      </form>

      <form onSubmit={handleBuy} className="mt-4 rounded-[28px] border border-sky-100 bg-sky-50 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-sky-800">Mock purchase</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Simulate premium currency purchase without a payment gateway.
            </p>
          </div>
          <div className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-sky-700">
            Simulated
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="number"
            min="1"
            className="input-field"
            value={acoinsToBuy}
            onChange={(event) => setACoinsToBuy(Number(event.target.value))}
          />
          <button type="submit" className="btn-secondary sm:min-w-44" disabled={buying}>
            {buying ? "Processing..." : "Buy ACoins"}
          </button>
        </div>
      </form>
    </section>
  );
}
