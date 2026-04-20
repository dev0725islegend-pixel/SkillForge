const LeaderboardList = ({ items, metricKey, metricLabel, emptyMessage }) => {
  if (!items.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((entry) => (
        <div
          key={`${metricKey}-${entry.id}-${entry.rank}`}
          className="flex items-center justify-between rounded-3xl border border-slate-100 bg-slate-50 px-4 py-4"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
              #{entry.rank}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">{entry.username}</p>
              <p className="text-sm text-slate-500">
                Level {entry.level} · {entry.streak} day streak
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-950">{entry[metricKey]}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{metricLabel}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default function LeaderboardPanel({
  loading,
  globalLeaderboard,
  skillLeaderboard,
  currentSkillName,
}) {
  return (
    <section className="card-surface animate-rise p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            Leaderboards
          </p>
          <h3 className="font-display mt-2 text-2xl font-semibold text-slate-950">
            Global and skill races
          </h3>
        </div>
        {loading ? (
          <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-500">
            Refreshing...
          </div>
        ) : null}
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">Global leaderboard</p>
            <p className="text-sm text-slate-500">Top players by XP</p>
          </div>
          <LeaderboardList
            items={globalLeaderboard}
            metricKey="xp"
            metricLabel="XP"
            emptyMessage="No one is on the board yet. Finish the first task and claim the top spot."
          />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">
              {currentSkillName || "Selected skill"} leaderboard
            </p>
            <p className="text-sm text-slate-500">Top players by skill XP</p>
          </div>
          <LeaderboardList
            items={skillLeaderboard}
            metricKey="skillXp"
            metricLabel="Skill XP"
            emptyMessage="Be the first player to score XP in this skill track."
          />
        </div>
      </div>
    </section>
  );
}
