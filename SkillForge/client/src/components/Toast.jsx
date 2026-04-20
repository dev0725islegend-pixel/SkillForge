export default function Toast({ title, description }) {
  return (
    <div className="fixed right-5 top-5 z-50 w-[min(360px,calc(100vw-2rem))] rounded-[28px] border border-emerald-200 bg-white p-4 shadow-soft animate-rise">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
