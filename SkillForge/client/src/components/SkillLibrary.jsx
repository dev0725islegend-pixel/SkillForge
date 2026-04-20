export default function SkillLibrary({ skills, selectedSkill, selectingSkillId, onSelectSkill }) {
  return (
    <section className="card-surface animate-rise p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            Skill library
          </p>
          <h3 className="font-display mt-2 text-2xl font-semibold text-slate-950">
            Twenty-five focused tracks
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Switch tracks any time. Your progress is preserved per skill, and your XP keeps
            compounding globally.
          </p>
        </div>
        <p className="text-sm text-slate-500">5 actionable tasks in each skill</p>
      </div>

      <div className="mt-6 grid max-h-[820px] gap-4 overflow-y-auto pr-1 md:grid-cols-2">
        {skills.map((skill) => {
          const isActive = selectedSkill === skill.id;
          const progressWidth = skill.completedTasks ? Math.max(skill.progressPercent, 10) : 0;

          return (
            <article
              key={skill.id}
              className={`rounded-[28px] border px-5 py-5 transition duration-300 ${
                isActive
                  ? "border-emerald-200 bg-emerald-50/80 shadow-lg shadow-emerald-100/60"
                  : "border-slate-100 bg-slate-50 hover:-translate-y-0.5 hover:border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {skill.category}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold text-slate-950">{skill.name}</h4>
                </div>
                <div className="rounded-2xl bg-white px-3 py-2 text-right shadow-sm">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Progress</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {skill.completedTasks}/{skill.totalTasks}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-500">{skill.description}</p>

              <div className="mt-4 h-3 rounded-full bg-white">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isActive ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                  style={{ width: `${progressWidth}%` }}
                />
              </div>

              <div className="mt-4 rounded-3xl border border-white bg-white px-4 py-4">
                <p className="text-sm font-semibold text-slate-900">{skill.tasks[0].title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{skill.tasks[0].description}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-slate-500">{skill.skillXp} skill XP earned</p>
                <button
                  type="button"
                  className={isActive ? "btn-primary" : "btn-secondary"}
                  onClick={() => onSelectSkill(skill.id)}
                  disabled={selectingSkillId === skill.id || isActive}
                >
                  {selectingSkillId === skill.id
                    ? "Switching..."
                    : isActive
                      ? "Active skill"
                      : "Activate"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
