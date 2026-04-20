export default function CurrentTaskCard({ user, isCompletingTask, onCompleteTask }) {
  const currentSkill = user.currentSkill;
  const currentTask = user.currentTask;
  const upcomingTasks = currentSkill?.tasks?.slice(user.currentTaskIndex + 1, user.currentTaskIndex + 4) || [];

  return (
    <section className="card-surface animate-rise p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            Current task
          </p>
          <h3 className="font-display mt-3 text-2xl font-semibold text-slate-950">
            {currentTask?.title || "Current skill completed"}
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {currentTask?.description ||
              "You finished this skill track. Pick another track below to keep the streak and XP flowing."}
          </p>

          {user.taskGuidance ? (
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-3xl border border-sky-100 bg-sky-50 px-4 py-4">
                <p className="text-sm font-semibold text-sky-700">AI-ready hint</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{user.taskGuidance.hint}</p>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50 px-4 py-4">
                <p className="text-sm font-semibold text-emerald-700">Next-step suggestion</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{user.taskGuidance.nextStep}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="w-full max-w-sm rounded-[28px] border border-slate-100 bg-slate-50 p-5">
          <p className="text-sm font-medium text-slate-500">Reward on completion</p>
          <div className="mt-4 flex gap-3">
            <div className="flex-1 rounded-2xl bg-white px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">XP</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">+10</p>
            </div>
            <div className="flex-1 rounded-2xl bg-white px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Credits</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">+10</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary mt-5 w-full"
            onClick={onCompleteTask}
            disabled={isCompletingTask || !currentTask}
          >
            {isCompletingTask ? "Completing task..." : "Complete task"}
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-[28px] border border-slate-100 bg-slate-50 p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700">Up next</p>
          <p className="text-sm text-slate-500">{currentSkill?.name || "No active skill"}</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {upcomingTasks.length ? (
            upcomingTasks.map((task, index) => (
              <div key={task.title} className="rounded-3xl border border-white bg-white px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Task {user.currentTaskIndex + index + 2}
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{task.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{task.description}</p>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-4 py-5 text-sm text-slate-500 md:col-span-3">
              Select a skill or finish your active task to reveal the next learning steps.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
