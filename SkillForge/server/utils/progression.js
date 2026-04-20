export const XP_PER_TASK = 10;
export const CREDITS_PER_TASK = 10;
export const XP_PER_LEVEL = 50;
export const CREDITS_PER_ACOIN = 100;

export const calculateLevel = (xp) => Math.floor(xp / XP_PER_LEVEL) + 1;

export const buildLevelProgress = (xp) => {
  const xpIntoLevel = xp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL - xpIntoLevel || XP_PER_LEVEL;

  return {
    xpIntoLevel,
    xpToNextLevel,
    progressPercent: Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
    xpPerLevel: XP_PER_LEVEL,
  };
};
