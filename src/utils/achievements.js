/**
 * Evaluates whether an achievement's criteria have actually been met based on live journal data.
 * @param {Object} ach - The achievement object.
 * @param {Object} data - The current journal data state.
 * @returns {Object} { isAchieved, current, target, progressPct, progressText, requirementText }
 */
export function evaluateAchievement(ach, data) {
  if (!ach || !data) {
    return {
      isAchieved: false,
      current: 0,
      target: 1,
      progressPct: 0,
      progressText: '0 / 1',
      requirementText: 'Complete the required milestone in your journal.'
    };
  }

  // If already marked unlocked in state
  if (ach.unlocked) {
    return {
      isAchieved: true,
      current: 1,
      target: 1,
      progressPct: 100,
      progressText: 'Completed ♡',
      requirementText: 'Achieved and unlocked!'
    };
  }

  switch (ach.id) {
    case 'ach1': {
      // 30 Days of Habit Practice (30 habit check-ins in habitHistory)
      const totalChecks = Object.values(data.habitHistory || {}).filter(Boolean).length;
      const target = 30;
      const current = Math.min(totalChecks, target);
      const isAchieved = totalChecks >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: Math.round((current / target) * 100),
        progressText: `${current} / ${target} check-ins`,
        requirementText: `Complete 30 habit check-ins in Habit Tracker (Current: ${totalChecks}/30)`
      };
    }

    case 'ach2': {
      // Read First Complete Book (at least 1 book completed in readingWishlist)
      const wishlist = data.visionBoard?.readingWishlist || [];
      const completedBooks = wishlist.filter((b) => b.status === 'Completed').length;
      const target = 1;
      const current = Math.min(completedBooks, target);
      const isAchieved = completedBooks >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: isAchieved ? 100 : 0,
        progressText: `${current} / ${target} book`,
        requirementText: `Mark at least 1 book as Completed in your Vision Board reading wishlist.`
      };
    }

    case 'ach3': {
      // Delivered Spoken Reflection (at least 1 speaking reflection logged)
      const speakingLogs = data.skillsData?.english?.speaking || [];
      const count = speakingLogs.length;
      const target = 1;
      const current = Math.min(count, target);
      const isAchieved = count >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: isAchieved ? 100 : 0,
        progressText: `${current} / ${target} recording`,
        requirementText: `Record or upload at least 1 spoken monologue in Skill Progress Studio.`
      };
    }

    case 'ach4': {
      // Completed Technical Module (at least 1 monthly focus with all milestones completed)
      const focuses = data.monthlyFocusList || [];
      const completedModules = focuses.filter(
        (m) => (m.milestones || []).length > 0 && m.milestones.every((ms) => ms.completed)
      ).length;
      const target = 1;
      const current = Math.min(completedModules, target);
      const isAchieved = completedModules >= target;

      const allMilestones = focuses.flatMap((m) => m.milestones || []);
      const doneMilestones = allMilestones.filter((ms) => ms.completed).length;

      return {
        isAchieved,
        current,
        target,
        progressPct: isAchieved ? 100 : (allMilestones.length > 0 ? Math.round((doneMilestones / allMilestones.length) * 100) : 0),
        progressText: isAchieved ? '1 / 1 focus completed' : `${doneMilestones} / ${allMilestones.length || 1} milestones`,
        requirementText: `Complete all milestones for a monthly focus skill in Monthly Focus Studio.`
      };
    }

    case 'ach5': {
      // First 7-Day Habit Streak (reach a 7-day streak on any habit)
      const habits = data.habits || [];
      const maxStreak = habits.length > 0 ? Math.max(0, ...habits.map((h) => h.streak || 0)) : 0;
      const target = 7;
      const current = Math.min(maxStreak, target);
      const isAchieved = maxStreak >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: Math.round((current / target) * 100),
        progressText: `${current} / ${target} days`,
        requirementText: `Reach a 7-day streak on any daily routine in Habit Tracker (Current best: ${maxStreak} days).`
      };
    }

    case 'ach6': {
      // Vocabulary Explorer (30 Words) (at least 30 vocabulary expressions added)
      const vocabList = data.skillsData?.english?.vocabulary || [];
      const count = vocabList.length;
      const target = 30;
      const current = Math.min(count, target);
      const isAchieved = count >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: Math.round((current / target) * 100),
        progressText: `${current} / ${target} expressions`,
        requirementText: `Add at least 30 vocabulary expressions in Skill Progress Studio (Current: ${count}/30).`
      };
    }

    case 'ach7': {
      // First Deep Work Hours Logged (at least 10 focus hours logged)
      const focuses = data.monthlyFocusList || [];
      const totalHours = focuses.reduce((sum, m) => sum + (Number(m.completedHours) || 0), 0);
      const target = 10;
      const current = Math.min(totalHours, target);
      const isAchieved = totalHours >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: Math.round((current / target) * 100),
        progressText: `${current} / ${target} hrs`,
        requirementText: `Log at least 10 focus hours in Monthly Focus Studio (Current: ${totalHours}/10 hrs).`
      };
    }

    case 'ach8': {
      // First Journal Reflection Penned (at least 1 journal entry written)
      const entries = data.journalEntries || [];
      const count = entries.length;
      const target = 1;
      const current = Math.min(count, target);
      const isAchieved = count >= target;
      return {
        isAchieved,
        current,
        target,
        progressPct: isAchieved ? 100 : 0,
        progressText: `${current} / ${target} entry`,
        requirementText: `Write and save your first reflection in Daily Journal Studio.`
      };
    }

    default: {
      // Custom user milestone
      const isAchieved = Boolean(ach.unlocked || ach.criteriaMet);
      return {
        isAchieved,
        current: isAchieved ? 1 : 0,
        target: 1,
        progressPct: isAchieved ? 100 : 0,
        progressText: isAchieved ? 'Completed ♡' : (ach.progress || 'In progress'),
        requirementText: ach.description || 'Complete this custom milestone in your personal journey.'
      };
    }
  }
}
