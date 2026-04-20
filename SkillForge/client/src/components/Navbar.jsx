const formatSkillName = (selectedSkill, skills) =>
  skills.find((skill) => skill.id === selectedSkill)?.name || "No active skill";

export default function Navbar({ user, onLogout }) {
  const initials = user.username.slice(0, 2).toUpperCase();

  return (
    <header className="card-surface mb-8 flex flex-col gap-5 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-600">
          SkillForge
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-slate-950">
          Ship progress every day.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Turn focused learning sessions into XP, credits, streaks, and leaderboard
          momentum.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900">{user.username}</p>
          <p className="text-sm text-slate-500">{formatSkillName(user.selectedSkill, user.skills)}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
          {initials}
        </div>
        <button type="button" onClick={onLogout} className="btn-secondary">
          Log out
        </button>
      </div>
    </header>
  );
}
