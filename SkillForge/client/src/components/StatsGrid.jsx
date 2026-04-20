const statItems = (user) => [
  { label: "Streak", value: `${user.streak} days`, hint: "Complete one task a day to keep it alive." },
  { label: "Credits", value: user.credits, hint: "Convert 100 credits into 1 ACoin." },
  { label: "ACoins", value: user.acoins, hint: "Premium currency for future unlocks and perks." },
  {
    label: "Completed tasks",
    value: user.skills.reduce((total, skill) => total + skill.completedTasks, 0),
    hint: "Progress compounds across every skill track.",
  },
];

export default function StatsGrid({ user }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statItems(user).map((item, index) => (
        <article
          key={item.label}
          className="card-surface animate-rise p-5"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <p className="text-sm font-medium text-slate-500">{item.label}</p>
          <p className="mt-3 font-display text-3xl font-semibold text-slate-950">{item.value}</p>
          <p className="mt-3 text-sm leading-6 text-slate-500">{item.hint}</p>
        </article>
      ))}
    </section>
  );
}
