const DAY_IN_MS = 24 * 60 * 60 * 1000;

const getUtcDayNumber = (date) => {
  const resolved = new Date(date);
  return Math.floor(
    Date.UTC(
      resolved.getUTCFullYear(),
      resolved.getUTCMonth(),
      resolved.getUTCDate(),
    ) / DAY_IN_MS,
  );
};

export const calculateStreakUpdate = (lastActiveDate, currentStreak, now = new Date()) => {
  if (!lastActiveDate) {
    return {
      streak: 1,
      incremented: true,
      reset: false,
      alreadyCompletedToday: false,
    };
  }

  const lastDay = getUtcDayNumber(lastActiveDate);
  const currentDay = getUtcDayNumber(now);

  if (lastDay === currentDay) {
    return {
      streak: currentStreak,
      incremented: false,
      reset: false,
      alreadyCompletedToday: true,
    };
  }

  if (lastDay === currentDay - 1) {
    return {
      streak: currentStreak + 1,
      incremented: true,
      reset: false,
      alreadyCompletedToday: false,
    };
  }

  return {
    streak: 1,
    incremented: true,
    reset: true,
    alreadyCompletedToday: false,
  };
};
