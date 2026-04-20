export default function ProgressCard({ user }) {
  const nextLevel = user.level + 1;
  const xpBarWidth = user.xp ? Math.max(user.progress.progressPercent, 6) : 0;

  return (
    <section className="card-surface animate-rise overflow-hidden p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            Experience
          </p>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <h2 className="font-display text-4xl font-semibold text-slate-950">{user.xp} XP</h2>
            <p className="pb-1 text-sm text-slate-500">
              {user.progress.xpToNextLevel} XP to level {nextLevel}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 px-4 py-3">
          <p className="text-sm font-medium text-emerald-700">Current level</p>
          <p className="font-display mt-1 text-3xl font-semibold text-emerald-900">
            Level {user.level}
          </p>
        </div>
      </div>

      <div className="mt-6 h-4 rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 transition-all duration-700"
          style={{ width: `${xpBarWidth}%` }}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4">
          <p className="text-sm font-medium text-slate-500">Active skill</p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {user.currentSkill?.name || "Choose a skill"}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {user.currentSkill
              ? `${user.currentSkill.completedTasks}/${user.currentSkill.totalTasks} tasks completed`
              : "Pick a skill to unlock your next task."}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4">
          <p className="text-sm font-medium text-slate-500">Skill progress</p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {user.currentSkill?.progressPercent || 0}% complete
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Level up every 50 XP. Every finished task grants 10 XP and 10 credits.
          </p>
        </div>
      </div>
    </section>
  );
}
