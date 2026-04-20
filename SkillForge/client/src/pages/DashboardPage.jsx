import { useEffect, useState } from "react";
import { leaderboardApi, userApi } from "../api/client.js";
import CurrentTaskCard from "../components/CurrentTaskCard.jsx";
import EconomyCard from "../components/EconomyCard.jsx";
import LeaderboardPanel from "../components/LeaderboardPanel.jsx";
import Navbar from "../components/Navbar.jsx";
import ProgressCard from "../components/ProgressCard.jsx";
import SkillLibrary from "../components/SkillLibrary.jsx";
import StatsGrid from "../components/StatsGrid.jsx";
import Toast from "../components/Toast.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function DashboardPage() {
  const { user, token, replaceUser, logout } = useAuth();
  const [busyAction, setBusyAction] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [globalLeaderboard, setGlobalLeaderboard] = useState([]);
  const [skillLeaderboard, setSkillLeaderboard] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  const refreshLeaderboards = async (skillId) => {
    setLeaderboardLoading(true);

    try {
      const [globalResponse, skillResponse] = await Promise.all([
        leaderboardApi.global(),
        leaderboardApi.bySkill(skillId),
      ]);

      setGlobalLeaderboard(globalResponse.leaderboard || []);
      setSkillLeaderboard(skillResponse.leaderboard || []);
    } catch (leaderboardError) {
      setError(leaderboardError.message);
    } finally {
      setLeaderboardLoading(false);
    }
  };

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  useEffect(() => {
    if (!user?.selectedSkill) {
      return;
    }

    refreshLeaderboards(user.selectedSkill);
  }, [user?.selectedSkill]);

  const runAction = async (actionKey, action) => {
    setBusyAction(actionKey);
    setError("");

    try {
      const response = await action();

      if (response.user) {
        replaceUser(response.user);
      }

      return response;
    } catch (actionError) {
      setError(actionError.message);
      return null;
    } finally {
      setBusyAction("");
    }
  };

  const handleCompleteTask = async () => {
    const response = await runAction("complete-task", () => userApi.completeTask(token));

    if (response) {
      const extraLine = response.leveledUp ? ` Level ${response.user.level} unlocked.` : "";
      setToast({
        title: "+10 XP · +10 Credits",
        description: `Task completed successfully.${extraLine}`,
      });
      await refreshLeaderboards(response.user.selectedSkill);
    }
  };

  const handleSelectSkill = async (skillId) => {
    const response = await runAction(`select-skill:${skillId}`, () =>
      userApi.selectSkill(token, skillId),
    );

    if (response) {
      setToast({
        title: "Skill switched",
        description: `${response.user.currentSkill?.name || "Skill"} is now active.`,
      });
    }
  };

  const handleConvertCredits = async (creditsToConvert) => {
    const response = await runAction("convert-credits", () =>
      userApi.convertCredits(token, creditsToConvert),
    );

    if (response) {
      setToast({
        title: "Credits converted",
        description: `${response.conversion.acoinsEarned} ACoins added to your balance.`,
      });
    }
  };

  const handleBuyACoins = async (amount) => {
    const response = await runAction("buy-acoins", () => userApi.buyACoins(token, amount));

    if (response) {
      setToast({
        title: "Purchase simulated",
        description: `${response.purchase.amount} ACoins added successfully.`,
      });
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Navbar user={user} onLogout={logout} />

        {error ? (
          <div className="mb-6 rounded-[28px] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <ProgressCard user={user} />
            <StatsGrid user={user} />
            <CurrentTaskCard
              user={user}
              isCompletingTask={busyAction === "complete-task"}
              onCompleteTask={handleCompleteTask}
            />
            <SkillLibrary
              skills={user.skills}
              selectedSkill={user.selectedSkill}
              selectingSkillId={busyAction.startsWith("select-skill:") ? busyAction.split(":")[1] : ""}
              onSelectSkill={handleSelectSkill}
            />
          </div>

          <div className="space-y-6">
            <EconomyCard
              credits={user.credits}
              acoins={user.acoins}
              converting={busyAction === "convert-credits"}
              buying={busyAction === "buy-acoins"}
              onConvert={handleConvertCredits}
              onBuy={handleBuyACoins}
            />
            <LeaderboardPanel
              loading={leaderboardLoading}
              globalLeaderboard={globalLeaderboard}
              skillLeaderboard={skillLeaderboard}
              currentSkillName={user.currentSkill?.name}
            />
          </div>
        </div>
      </div>

      {toast ? <Toast title={toast.title} description={toast.description} /> : null}
    </div>
  );
}
