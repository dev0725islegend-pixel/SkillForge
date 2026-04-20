import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GoogleSignInButton from "../components/GoogleSignInButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const featureCards = [
  {
    title: "Progress that feels tangible",
    body: "Track XP, streaks, credits, and your next level in one calm command center.",
  },
  {
    title: "Skill tracks that compound",
    body: "Move across twenty-five tracks without losing your per-skill progress or leaderboard momentum.",
  },
  {
    title: "Built for a real product loop",
    body: "Daily actions, reward systems, and simple premium currency hooks create a startup-ready foundation.",
  },
];

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, signup, googleLogin } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (mode === "signup") {
        await signup(form);
      } else {
        await login({
          email: form.email,
          password: form.password,
        });
      }

      navigate("/");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleCredential = async (credential) => {
    setBusy(true);
    setError("");

    try {
      await googleLogin(credential);
      navigate("/");
    } catch (googleError) {
      setError(googleError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="card-surface flex flex-col justify-between overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-600">
              SkillForge
            </p>
            <h1 className="font-display mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              Forge consistent learning into visible progress.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              Complete actionable tasks, grow your streak, convert credits into ACoins,
              and compete on leaderboards that make momentum feel real.
            </p>
          </div>

          <div className="mt-10 grid gap-4">
            {featureCards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-[28px] border border-white/80 bg-white/70 p-5 shadow-soft animate-rise"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="font-display text-xl font-semibold text-slate-950">{card.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-500">{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="card-surface flex items-center px-6 py-8 sm:px-8">
          <div className="w-full">
            <div className="flex rounded-2xl bg-slate-100 p-1">
              {["login", "signup"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    mode === tab ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
                  }`}
                  onClick={() => setMode(tab)}
                >
                  {tab === "login" ? "Log in" : "Create account"}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="font-display text-3xl font-semibold text-slate-950">
                {mode === "signup" ? "Start your first streak" : "Welcome back"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {mode === "signup"
                  ? "Create your account and jump straight into a skill track."
                  : "Log in to continue your current skill and keep the streak alive."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {mode === "signup" ? (
                <div>
                  <label htmlFor="username" className="label-text">
                    Username
                  </label>
                  <input
                    id="username"
                    name="username"
                    className="input-field"
                    placeholder="forgeyourname"
                    value={form.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              ) : null}

              <div>
                <label htmlFor="email" className="label-text">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input-field"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="label-text">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="input-field"
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              <button type="submit" className="btn-primary w-full" disabled={busy}>
                {busy
                  ? "Please wait..."
                  : mode === "signup"
                    ? "Create SkillForge account"
                    : "Log in to dashboard"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Or continue with Google
              </p>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <GoogleSignInButton onCredential={handleGoogleCredential} />
          </div>
        </section>
      </div>
    </div>
  );
}
