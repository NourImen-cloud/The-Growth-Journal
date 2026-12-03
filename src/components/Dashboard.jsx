import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  Flame, 
  Heart, 
  Calendar, 
  Languages, 
  PenTool, 
  Headphones, 
  Award, 
  Compass, 
  Edit3, 
  RotateCcw,
  Pencil,
  Trash2,
  X
} from 'lucide-react';
import { useJournal } from '../context/JournalContext';
import PomodoroWidget from './PomodoroWidget';
import { CuteRibbonBow, LavenderVase, Paperclip, FluffyMascot } from './AestheticDecorations';
import { playSoftPop } from '../utils/audio';
import { firePastelConfetti } from '../utils/confetti';
import { getDynamicWeeklyOverview } from '../utils/time';

const dailyMotivations = [
  { text: "One day all your hard work will pay off.", footer: "Keep shining brightly ♡", gradient: "from-[#E9D5FF] via-[#FCE7F3] to-[#FEF08A]" },
  { text: "Small daily improvements over time lead to stunning results.", footer: "Trust the process ♡", gradient: "from-[#FCE7F3] via-[#EDE9FE] to-[#BAE6FD]" },
  { text: "You don't have to be extreme, just consistent.", footer: "Step by step ♡", gradient: "from-[#FEF08A] via-[#FBCFE8] to-[#E9D5FF]" },
  { text: "The secret of getting ahead is getting started.", footer: "Today is your day ♡", gradient: "from-[#EDE9FE] via-[#FCE7F3] to-[#FED7AA]" },
  { text: "Be proud of every step you take toward your dreams.", footer: "Celebrate yourself ♡", gradient: "from-[#E0E7FF] via-[#FCE7F3] to-[#FDE047]" },
  { text: "Discipline is simply choosing who you want to become.", footer: "Focus and flourish 🌸", gradient: "from-[#F5D0FE] via-[#E0E7FF] to-[#BBF7D0]" },
  { text: "Quiet mornings build powerful futures.", footer: "Your time is sacred ♡", gradient: "from-[#DDD6FE] via-[#FBCFE8] to-[#FEF08A]" },
  { text: "You are capable of far more than you know.", footer: "Believe a little more ♡", gradient: "from-[#FED7AA] via-[#FCE7F3] to-[#E9D5FF]" },
  { text: "Consistency turns average into excellence.", footer: "Keep showing up ♡", gradient: "from-[#FCE7F3] via-[#DDD6FE] to-[#BAE6FD]" },
  { text: "Breathe. You don't have to figure it all out today.", footer: "Peaceful progress 🌸", gradient: "from-[#E9D5FF] via-[#FED7AA] to-[#FCE7F3]" },
  { text: "Every expert was once a beginner who refused to quit.", footer: "You've got this ♡", gradient: "from-[#BAE6FD] via-[#EDE9FE] to-[#FCE7F3]" },
  { text: "What you water today will bloom tomorrow.", footer: "Patience and grace 🌸", gradient: "from-[#BBF7D0] via-[#FCE7F3] to-[#DDD6FE]" },
  { text: "Success is the sum of small efforts repeated daily.", footer: "Little by little ♡", gradient: "from-[#FDE047] via-[#FBCFE8] to-[#E0E7FF]" },
  { text: "Fall in love with the quiet process of learning.", footer: "Curiosity is magic ♡", gradient: "from-[#E9D5FF] via-[#FCE7F3] to-[#FEF08A]" },
  { text: "Your future self will thank you for today's dedication.", footer: "Make yourself proud ♡", gradient: "from-[#FCE7F3] via-[#E0E7FF] to-[#FED7AA]" },
  { text: "Mistakes are proof that you are trying and growing.", footer: "Keep going forward 🌸", gradient: "from-[#FED7AA] via-[#DDD6FE] to-[#BAE6FD]" },
  { text: "Courage doesn't always roar. Sometimes it's a quiet whisper.", footer: "I will try again tomorrow ♡", gradient: "from-[#DDD6FE] via-[#FBCFE8] to-[#FEF08A]" },
  { text: "Focus on progress, not perfection.", footer: "Grace over guilt ♡", gradient: "from-[#E0E7FF] via-[#FCE7F3] to-[#BBF7D0]" },
  { text: "A gentle reminder: You are doing better than you think.", footer: "Be kind to yourself ♡", gradient: "from-[#FCE7F3] via-[#FED7AA] to-[#E9D5FF]" },
  { text: "Energy flows where attention goes.", footer: "Guard your focus 🌸", gradient: "from-[#BAE6FD] via-[#DDD6FE] to-[#FCE7F3]" },
  { text: "The magic you're looking for is in the work you avoid.", footer: "Start with 5 minutes ♡", gradient: "from-[#FEF08A] via-[#FCE7F3] to-[#E0E7FF]" },
  { text: "Bloom with grace and quiet confidence.", footer: "Shine your own light ♡", gradient: "from-[#F5D0FE] via-[#FED7AA] to-[#BAE6FD]" },
  { text: "Action creates clarity. Start before you feel ready.", footer: "Take the leap ♡", gradient: "from-[#E9D5FF] via-[#FCE7F3] to-[#FED7AA]" },
  { text: "Celebrate the small wins. They are your milestones.", footer: "Every victory counts 🌸", gradient: "from-[#BBF7D0] via-[#DDD6FE] to-[#FCE7F3]" },
  { text: "Your potential is unlimited. Your focus is your power.", footer: "Own this day ♡", gradient: "from-[#FED7AA] via-[#E0E7FF] to-[#FDE047]" },
  { text: "Peace begins the moment you choose not to rush.", footer: "Slow and steady ♡", gradient: "from-[#DDD6FE] via-[#FCE7F3] to-[#BAE6FD]" },
  { text: "Great things are done by a series of small things brought together.", footer: "One piece at a time ♡", gradient: "from-[#FCE7F3] via-[#FEF08A] to-[#E9D5FF]" },
  { text: "You are the author of this chapter. Write it beautifully.", footer: "Your story matters 🌸", gradient: "from-[#E0E7FF] via-[#FBCFE8] to-[#FED7AA]" },
  { text: "Do something today that makes tomorrow easier.", footer: "Gift to your future self ♡", gradient: "from-[#FED7AA] via-[#BAE6FD] to-[#DDD6FE]" },
  { text: "Cultivate a mind that sees opportunities in obstacles.", footer: "Growth mindset ♡", gradient: "from-[#FDE047] via-[#FCE7F3] to-[#E0E7FF]" },
  { text: "Believe in who you are becoming, every single sunrise.", footer: "You are blooming ♡", gradient: "from-[#E9D5FF] via-[#FED7AA] to-[#FCE7F3]" },
];

function guessDurationFromTime(timeStr) {
  if (!timeStr) return null;
  // Match formats like "13:00 to 15:00", "13:00 - 15:00", "1:00 PM to 3:00 PM", "08:00 - 10:30"
  const match = timeStr.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:to|-)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (!match) return null;
  let [, h1, m1 = '0', p1, h2, m2 = '0', p2] = match;
  let hour1 = parseInt(h1, 10);
  let min1 = parseInt(m1, 10);
  let hour2 = parseInt(h2, 10);
  let min2 = parseInt(m2, 10);

  if (p1 && p1.toLowerCase() === 'pm' && hour1 < 12) hour1 += 12;
  if (p1 && p1.toLowerCase() === 'am' && hour1 === 12) hour1 = 0;
  if (p2 && p2.toLowerCase() === 'pm' && hour2 < 12) hour2 += 12;
  if (p2 && p2.toLowerCase() === 'am' && hour2 === 12) hour2 = 0;

  const totalMin1 = hour1 * 60 + min1;
  const totalMin2 = hour2 * 60 + min2;
  const diff = totalMin2 - totalMin1;

  if (diff > 0) {
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    if (hours > 0 && mins === 0) return `${hours} hr${hours > 1 ? 's' : ''}`;
    if (hours > 0 && mins > 0) return `${hours} hr ${mins} mins`;
    if (hours === 0 && mins > 0) return `${mins} mins`;
  }
  return null;
}

export default function Dashboard() {
  const { 
    data, 
    setActiveSection, 
    toggleScheduleItem, 
    addScheduleItem, 
    updateScheduleItem,
    deleteScheduleItem,
    toggleHabitDate, 
    addHabit,
    updateMonthlySkill,
    addQuickNote,
    logStudyTime
  } = useJournal();

  // Weekly Overview Dynamic Calculation
  const dynamicWeeklyOverview = getDynamicWeeklyOverview(data.studyHistory, data.todaySchedule);
  const weeklyTotalHours = dynamicWeeklyOverview.reduce((sum, d) => sum + d.hours, 0);
  const maxWeeklyHours = Math.max(4, ...dynamicWeeklyOverview.map(d => d.hours));

  // Skill Studio Breakdown Dynamic Calculations
  const speakingLogs = data.skillsData?.english?.speaking || [];
  const writingLogs = data.skillsData?.english?.writing || [];
  const listeningLogs = data.skillsData?.english?.listening || [];
  const vocabDeck = data.skillsData?.english?.vocabulary || [];
  const vocabMasteredCount = vocabDeck.filter((v) => v.mastered).length;
  const vocabProgress = vocabDeck.length > 0 ? Math.round((vocabMasteredCount / vocabDeck.length) * 100) : 0;
  const totalStudioMilestones =
    speakingLogs.length + writingLogs.length + listeningLogs.length + vocabMasteredCount;

  // Long-Term Goals Dynamic Calculations
  const uniqueHabitPracticeDays = new Set(
    Object.entries(data.habitHistory || {})
      .filter(([, completed]) => Boolean(completed))
      .map(([key]) => key.split('_').pop())
  ).size;
  const habit30DayProgress = Math.min(100, Math.round((uniqueHabitPracticeDays / 30) * 100));

  const completedBooksCount = (data.visionBoard?.readingWishlist || []).filter((book) => {
    const s = (book.status || '').toLowerCase();
    return s === 'finished' || s === 'completed' || s === 'read';
  }).length;
  const booksGoalProgress = Math.min(100, Math.round((completedBooksCount / 12) * 100));

  const journalReflectionsCount = (data.journalEntries || []).length;
  const journalGoalProgress = Math.min(100, Math.round((journalReflectionsCount / 20) * 100));
  const [showLogTimeModal, setShowLogTimeModal] = useState(false);
  const [customLogHours, setCustomLogHours] = useState('1');

  // Today's Plan Modal & Editing State
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [planTitle, setPlanTitle] = useState('');
  const [planTime, setPlanTime] = useState('');
  const [planDuration, setPlanDuration] = useState('1 hr');

  const [newNoteText, setNewNoteText] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);

  // Quick Add Habit Modal
  const [showAddHabitModal, setShowAddHabitModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Learning');
  const [newHabitColor, setNewHabitColor] = useState('#A855F7');

  // Quick Edit Monthly Skill Modal
  const currentMonth = data.monthlyFocusList[0];
  const [showEditSkillModal, setShowEditSkillModal] = useState(false);
  const [quickSkillName, setQuickSkillName] = useState(currentMonth.skill);
  const [quickGoal, setQuickGoal] = useState(currentMonth.goal);
  const [quickTargetHours, setQuickTargetHours] = useState(currentMonth.targetHours);

  // Daily Motivation (changes every day based on date)
  const todayDayNumber = new Date().getDate(); // 1 to 31
  const [motivationIndex, setMotivationIndex] = useState(Math.max(0, todayDayNumber - 1) % dailyMotivations.length);
  const currentMotivation = dailyMotivations[motivationIndex];

  const handleNextMotivation = (e) => {
    e.stopPropagation();
    playSoftPop();
    setMotivationIndex((prev) => (prev + 1) % dailyMotivations.length);
  };

  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate today's habit completion
  const todayHabitsDoneCount = data.habits.filter(
    (h) => data.habitHistory?.[`${h.id}_${todayStr}`]
  ).length;

  const currentMonthProgress = currentMonth.targetHours > 0
    ? Math.round((currentMonth.completedHours / currentMonth.targetHours) * 100)
    : 0;

  // Plan Handlers
  const handleTimeChange = (val) => {
    setPlanTime(val);
    const guessed = guessDurationFromTime(val);
    if (guessed) {
      setPlanDuration(guessed);
    }
  };

  const handleOpenAddPlan = () => {
    playSoftPop();
    setEditingPlanId(null);
    setPlanTitle('');
    setPlanTime('');
    setPlanDuration('1 hr');
    setShowPlanModal(true);
  };

  const handleOpenEditPlan = (item) => {
    playSoftPop();
    setEditingPlanId(item.id);
    setPlanTitle(item.title);
    setPlanTime(item.time);
    setPlanDuration(item.duration || '1 hr');
    setShowPlanModal(true);
  };

  const handleSavePlan = (e) => {
    e.preventDefault();
    if (!planTitle.trim() || !planTime.trim()) return;
    if (editingPlanId) {
      updateScheduleItem(editingPlanId, {
        time: planTime.trim(),
        title: planTitle.trim(),
        duration: planDuration.trim() || '45 mins',
      });
    } else {
      addScheduleItem({
        time: planTime.trim(),
        title: planTitle.trim(),
        duration: planDuration.trim() || '45 mins',
        category: 'Focus',
        color: '#A855F7',
      });
    }
    setShowPlanModal(false);
  };

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit({
      name: newHabitName.trim(),
      category: newHabitCategory,
      color: newHabitColor,
    });
    setNewHabitName('');
    setShowAddHabitModal(false);
  };

  const handleQuickSaveSkill = (e) => {
    e.preventDefault();
    updateMonthlySkill(currentMonth.id, {
      skill: quickSkillName,
      goal: quickGoal,
      targetHours: Number(quickTargetHours),
    });
    setShowEditSkillModal(false);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addQuickNote(newNoteText.trim());
    setNewNoteText('');
    setShowAddNote(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* 3-Column Top Grid: Monthly/Today's Focus + Pomodoro + Tasks Today */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Widget 1: Today's Focus & Monthly Skill */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>⭐</span>
              <span>Today's Focus</span>
            </div>
            <button
              onClick={() => {
                setQuickSkillName(currentMonth.skill);
                setQuickGoal(currentMonth.goal);
                setQuickTargetHours(currentMonth.targetHours);
                setShowEditSkillModal(true);
              }}
              className="text-[11px] font-semibold text-[#A855F7] dark:text-purple-300 hover:text-[#7E22CE] flex items-center gap-1 bg-[#FAF5FD] dark:bg-purple-950/50 px-2 py-0.5 rounded-full border border-[#EEDBFA] dark:border-purple-800"
            >
              <Edit3 className="w-3 h-3" />
              <span>Define Skill</span>
            </button>
          </div>

          <div className="my-3 flex items-center gap-4">
            {/* Circular Progress Ring */}
            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#F3E8FF"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="url(#purpleGradient)"
                  strokeWidth="9"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * currentMonthProgress) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-title font-bold text-xl text-[#4A3258]">
                  {currentMonthProgress}%
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#937C9E] -mt-0.5">
                  Completed
                </span>
              </div>
            </div>

            {/* Target Hours & Goal */}
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7F6B8A] font-medium">Monthly Skill:</span>
                <span className="font-bold text-[#6B21A8] bg-[#F5EEFB] px-2 py-0.5 rounded-full text-[11px] truncate max-w-[120px]">
                  {currentMonth.skill}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7F6B8A] font-medium">Study Hours:</span>
                <span className="font-bold text-[#4B3657]">
                  {currentMonth.completedHours} / {currentMonth.targetHours} hrs
                </span>
              </div>
              <div className="w-full bg-[#F3ECF8] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-linear-to-r from-[#C084FC] to-[#8B5CF6] h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, currentMonthProgress)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quote Pill */}
          <div className="bg-[#FAF5FC] border border-[#EEDBFA] rounded-2xl p-2.5 text-[11px] text-[#695275] italic leading-snug">
            "{currentMonth.quote}"
          </div>
        </div>

        {/* Widget 2: Pomodoro Timer */}
        <PomodoroWidget />

        {/* Widget 3: Tasks & Habits Today (with direct + Add Habit button!) */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3EAF8]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>🌸</span>
              <span>Tasks & Habits Today</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddHabitModal(true)}
                className="text-[11px] font-semibold text-[#8B5CF6] dark:text-purple-300 bg-[#F7EFFC] dark:bg-purple-900/50 hover:bg-[#EEDBFA] dark:hover:bg-purple-900/70 border border-[#EEDBFA] dark:border-purple-800 px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1 shadow-2xs"
                title="Add a new routine"
              >
                <Plus className="w-3 h-3" />
                <span>Add Habit</span>
              </button>
              <button
                onClick={() => setActiveSection('habitTracker')}
                className="text-[11px] font-semibold text-[#A855F7] hover:underline"
              >
                Habit Grid
              </button>
            </div>
          </div>

          {/* Quick list of today's habits */}
          <div className="my-2 space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {data.habits.length === 0 ? (
              <div className="text-center py-6 text-xs text-[#9E8AA9] italic">
                No habits added yet. Click "+ Add Habit" to start!
              </div>
            ) : (
              data.habits.slice(0, 6).map((habit) => {
                const historyKey = `${habit.id}_${todayStr}`;
                const isChecked = !!data.habitHistory?.[historyKey];
                return (
                  <div
                    key={habit.id}
                    onClick={() => toggleHabitDate(habit.id, todayStr)}
                    className={`
                      flex items-center justify-between p-2 rounded-xl text-xs cursor-pointer transition-all
                      ${isChecked ? 'bg-[#F4EDFA] text-[#6E4287]' : 'hover:bg-[#FAF6FC] text-[#55435E]'}
                    `}
                  >
                    <div className="flex items-center gap-2.5">
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#A855F7] fill-[#EDE5F8]" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#C9BACF]" />
                      )}
                      <span className={`font-medium ${isChecked ? 'line-through opacity-70' : ''}`}>
                        {habit.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#A694AF]">
                      <Flame className="w-3 h-3 text-amber-500 fill-amber-400" />
                      <span>{habit.streak}d</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-[#F3EAF8] flex items-center justify-between text-[11px] text-[#867391]">
            <span>Completed {todayHabitsDoneCount} of {data.habits.length} habits today</span>
            <span className="text-pink-500 font-bold">You've got this! ♡</span>
          </div>
        </div>
      </div>

      {/* Middle Row: Today's Plan + Subject/Skill Progress + Motivation Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 4: Today's Plan (Schedule) */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#F3EAF8]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
                <span>Today's Plan</span>
              </div>
              <button
                onClick={handleOpenAddPlan}
                className="text-[11px] font-semibold text-[#A855F7] dark:text-purple-300 bg-[#F7EFFC] dark:bg-purple-900/50 hover:bg-[#EEDFFA] dark:hover:bg-purple-900/70 border border-[#EEDBFA] dark:border-purple-800 px-2.5 py-1 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Block</span>
              </button>
            </div>

            {/* Plan Timeline Items */}
            <div className="mt-3 space-y-2 max-h-72 overflow-y-auto pr-1">
              {data.todaySchedule.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#9B88A5] italic">
                  Your day is open. Click "+ Add Block" to plan your morning & focus sessions! ♡
                </div>
              ) : (
                data.todaySchedule.map((item) => (
                  <div
                    key={item.id}
                    className={`
                      flex items-start justify-between p-3 rounded-2xl text-xs transition-all border group
                      ${item.completed 
                        ? 'bg-[#FAF7FC] dark:bg-[#20182E] border-[#EEDBFA] dark:border-[#3E2F54] text-[#887593] dark:text-[#7A6A8C]' 
                        : 'bg-white dark:bg-[#281F38] border-[#F0E5F5] dark:border-[#43345A] text-[#4E3C56] dark:text-[#E8DEF2] hover:border-[#D8B4FE] dark:hover:border-[#7A5B9C] shadow-2xs'}
                    `}
                  >
                    {/* Left: Checkbox + Title + Time/Duration Info */}
                    <div 
                      onClick={() => toggleScheduleItem(item.id)}
                      className="flex items-start gap-2.5 flex-1 min-w-0 cursor-pointer"
                    >
                      <button
                        type="button"
                        className="text-[#A855F7] hover:text-[#9333EA] transition-colors shrink-0 mt-0.5"
                        title={item.completed ? "Mark incomplete" : "Mark completed"}
                      >
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-purple-500 fill-purple-100 dark:fill-purple-950/40" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#C4B2D4] hover:text-[#A855F7]" />
                        )}
                      </button>

                      <div className="flex-1 min-w-0">
                        {/* Task Title - Spacious and never prematurely truncated */}
                        <p className={`font-semibold text-xs leading-snug break-words ${item.completed ? 'plan-item-title-completed line-through text-[#9986A4]' : 'plan-item-title text-[#44334C]'}`}>
                          {item.title}
                        </p>

                        {/* Subline: Time range badge + Duration pill */}
                        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                          <span className="plan-item-time font-mono text-[11px] font-semibold text-[#8C52AA] bg-[#F7EFFC] px-2 py-0.5 rounded-md border border-[#EDE2F4]">
                            {item.time}
                          </span>
                          <span className="plan-item-duration font-mono text-[10px] text-[#8A7996] bg-[#FDFBFD] px-2 py-0.5 rounded-md border border-[#EFE8F5]">
                            {item.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Edit & Delete buttons */}
                    <div className="flex items-center gap-1 shrink-0 ml-2 pt-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditPlan(item);
                        }}
                        className="p-1.5 rounded-lg text-[#9E8CA9] dark:text-[#C5B5D8] hover:text-[#9333EA] dark:hover:text-[#FAF5FF] hover:bg-[#F3EAF8] dark:hover:bg-[#43325C] transition-colors cursor-pointer"
                        title="Edit task"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteScheduleItem(item.id);
                        }}
                        className="p-1.5 rounded-lg text-[#9E8CA9] dark:text-[#C5B5D8] hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        title="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-[#F3EAF8] text-right">
            <span className="text-[11px] text-[#A291AB]">Plan with calm intention</span>
          </div>
        </div>

        {/* Card 5: Skill / Subject Progress */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EAF8]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>Skill Studio Breakdown</span>
            </div>
            <button
              onClick={() => setActiveSection('skillProgress')}
              className="text-[11px] font-semibold text-[#A855F7] hover:underline"
            >
              Open Studio
            </button>
          </div>

          {/* Skill Breakdown Rows */}
          <div className="my-2 space-y-3">
            {[
              { name: 'Speaking Practice', icon: Headphones, progress: speakingLogs.length * 20, color: '#A855F7', detail: `${speakingLogs.length} ${speakingLogs.length === 1 ? 'log' : 'logs'} recorded` },
              { name: 'Essay Writing', icon: PenTool, progress: writingLogs.length * 25, color: '#EC4899', detail: `${writingLogs.length} submitted` },
              { name: 'Listening & Podcasts', icon: Sparkles, progress: listeningLogs.length * 25, color: '#3B82F6', detail: `${listeningLogs.length} completed` },
              { name: 'Vocabulary Deck', icon: Languages, progress: vocabProgress, color: '#F59E0B', detail: `${vocabMasteredCount}/${vocabDeck.length} mastered` },
            ].map((skill, idx) => {
              const Icon = skill.icon;
              const boundedProgress = Math.min(100, skill.progress);
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-[#523F5B]">
                      <Icon className="w-3.5 h-3.5" style={{ color: skill.color }} />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-[#9785A1]">{skill.detail}</span>
                      <span className="font-bold text-[11px]" style={{ color: skill.color }}>
                        {boundedProgress}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-[#F3ECF8] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${boundedProgress}%`, backgroundColor: skill.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#F3EAF8] text-right">
            <span className="text-[11px] text-[#86569B] font-medium">
              {totalStudioMilestones === 0
                ? 'Ready for your first session ♡'
                : `${totalStudioMilestones} ${totalStudioMilestones === 1 ? 'milestone' : 'milestones'} logged in studio ♡`}
            </span>
          </div>
        </div>

        {/* Card 6: Daily Motivation Polaroid (changes every day!) */}
        <div className="relative bg-white/95 rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between overflow-hidden">
          {/* Header with day indicator & shuffle button */}
          <div className="flex items-center justify-between pb-1 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>Daily Motivation</span>
            </div>
            <button
              onClick={handleNextMotivation}
              className="text-[10px] text-[#A855F7] hover:text-[#7E22CE] bg-[#FAF5FD] dark:bg-purple-950/50 border border-[#EEDBFA] dark:border-purple-800 px-2 py-0.5 rounded-full flex items-center gap-1 transition-all active:scale-95 shadow-2xs font-semibold"
              title="Click to discover another inspiring quote"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Shuffle</span>
            </button>
          </div>

          {/* Polaroid Frame */}
          <div className="relative bg-[#FFFDF9] border border-[#E8DCB8] p-3 rounded-2xl shadow-md rotate-1 transition-all hover:rotate-0 duration-300">
            {/* Purple Washi Tape across top */}
            <div className="washi-tape washi-tape-purple"></div>

            {/* Butterfly sticker */}
            <div className="absolute -top-3 -left-3 text-2xl select-none animate-pulse">
              🦋
            </div>

            {/* Polaroid Photo area with today's dynamic quote */}
            <div className={`relative min-h-[145px] rounded-xl overflow-hidden bg-linear-to-tr ${currentMotivation.gradient} flex flex-col items-center justify-center p-4 text-center transition-all duration-500`}>
              <p className="font-handwriting text-2xl md:text-3xl text-[#4A285E] leading-snug drop-shadow-xs">
                "{currentMotivation.text}"
              </p>
              <Heart className="w-4 h-4 text-pink-500 fill-pink-400 mt-2 animate-pulse" />
            </div>

            {/* Polaroid footer caption with cute Fluffy puppy */}
            <div className="pt-2 flex items-center justify-between text-xs text-[#7F6B8A]">
              <span className="font-handwriting text-base text-[#6F5B7A]">
                {currentMotivation.footer}
              </span>
              <FluffyMascot className="w-10 h-10 -mr-1" />
            </div>
          </div>

          <div className="mt-2 text-center text-[11px] text-[#A18EA9]">
            <span>Day {todayDayNumber} inspiration for {data.profile.name} ♡</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Weekly Study Overview + Goals & Milestones + Quick Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 7: Weekly Study Overview */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-2 right-4">
            <Paperclip className="w-4 h-7" color="#C084FC" />
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-[#F3EAF8]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>Weekly Overview</span>
            </div>
            <button
              onClick={() => {
                playSoftPop();
                setShowLogTimeModal(true);
              }}
              className="text-[11px] font-semibold text-[#A855F7] bg-[#F7EFFC] hover:bg-[#EEDFFA] border border-[#EEDBFA] px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
              title="Log study or focus time"
            >
              <Plus className="w-3 h-3" />
              <span>Log Focus</span>
            </button>
          </div>

          {/* Dynamic Soft Curve / Bar Chart Representation */}
          <div className="my-3">
            <div className="flex items-end justify-between h-28 gap-2 pt-4 px-1">
              {dynamicWeeklyOverview.map((item, idx) => {
                const heightPercent = item.hours > 0 ? Math.min(100, Math.max(14, (item.hours / maxWeeklyHours) * 100)) : 8;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                    <span className="text-[10px] font-mono font-bold text-[#8C52AA] transition-opacity">
                      {item.hours > 0 ? `${item.hours}h` : '0h'}
                    </span>
                    <div className="w-full bg-[#F3ECF8] rounded-t-lg h-20 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          item.isToday
                            ? 'bg-linear-to-t from-[#A855F7] to-[#EC4899] shadow-xs'
                            : 'bg-linear-to-t from-[#B185DB] to-[#D8B4FE] group-hover:from-[#9333EA] group-hover:to-[#C084FC]'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className={`text-[11px] font-medium transition-colors ${
                      item.isToday
                        ? 'text-[#86569B] font-bold underline decoration-[#C084FC] decoration-2'
                        : 'text-[#786483]'
                    }`}>
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stat Footer */}
          <div className="pt-2 border-t border-[#F3EAF8] flex items-center justify-between text-xs">
            <div>
              <span className="text-[#887593]">This Week: </span>
              <span className="font-bold text-[#4B3657]">{weeklyTotalHours.toFixed(1)} hrs</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] ${
              weeklyTotalHours >= 10
                ? 'bg-emerald-50 text-emerald-700 font-bold'
                : weeklyTotalHours > 0
                ? 'bg-purple-50 text-purple-700'
                : 'bg-purple-50 text-purple-600'
            }`}>
              {weeklyTotalHours >= 10 ? 'Elite Focus ♡' : weeklyTotalHours > 0 ? 'Consistent ♡' : 'Ready for Day 1'}
            </span>
          </div>
        </div>

        {/* Card 8: Goals & Future Milestones */}
        <div className="bg-white/90 backdrop-blur-xs rounded-3xl p-5 border border-[#ECE0F2] shadow-soft-card flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3EAF8]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider">
              <span>Long-Term Goals</span>
            </div>
            <button
              onClick={() => setActiveSection('visionBoard')}
              className="text-[11px] font-semibold text-[#A855F7] hover:underline"
            >
              Vision Board
            </button>
          </div>

          <div className="my-2 space-y-2.5">
            {[
              { title: 'Complete First 30 Days of Habit Consistency', progress: habit30DayProgress, color: '#C084FC' },
              { title: 'Read 12 Books this Season', progress: booksGoalProgress, color: '#F472B6' },
              { title: 'Conquer Core Monthly Skill Focus', progress: currentMonthProgress, color: '#38BDF8' },
              { title: 'Pen 20 Introspective Journal Reflections', progress: journalGoalProgress, color: '#4ADE80' },
            ].map((goal, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#523F5B]">{goal.title}</span>
                  <span className="font-bold text-[11px] text-[#6E4287]">{goal.progress}%</span>
                </div>
                <div className="w-full bg-[#F3ECF8] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${goal.progress}%`, backgroundColor: goal.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Note Badge */}
          <div className="bg-[#FFFDF4] border border-[#F2E6C3] rounded-xl p-2 text-center rotate-[-1deg]">
            <span className="font-handwriting text-sm text-[#735A3D]">Make it happen ♡</span>
          </div>
        </div>

        {/* Card 9: Quick Notes & Sticky Reminders */}
        <div className="relative bg-[#FFFBF3] rounded-3xl p-5 border border-[#F3E5C7] shadow-soft-card flex flex-col justify-between">
          <div className="absolute -top-3 left-6">
            <Paperclip className="w-4 h-7" color="#A855F7" />
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-[#EFE0C2]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#86569B] uppercase tracking-wider pl-4">
              <span>Quick Notes</span>
            </div>
            <button
              onClick={() => setShowAddNote(true)}
              className="p-1 rounded-full text-[#8C765C] hover:bg-[#F7EED8]"
              title="Add note"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="my-2 space-y-2 max-h-48 overflow-y-auto pr-1">
            {(data.quickNotes || []).map((note, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-[#5D472F] font-handwriting text-base leading-snug"
              >
                <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-300 shrink-0 mt-1" />
                <span>{note}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#EFE0C2] flex items-center justify-between">
            <span className="text-[10px] text-[#9C8265]">Keep your affirmations close</span>
            <LavenderVase className="w-8 h-10 -mb-2" />
          </div>
        </div>
      </div>

      {/* Quick Add Habit Modal */}
      {showAddHabitModal && (
        <div className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-1">
              Add New Daily Routine 🌸
            </h3>
            <p className="text-xs text-[#897793] mb-4">
              Track a small daily habit to build your future self.
            </p>

            <form onSubmit={handleAddHabit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Routine Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. 15 min Speaking / Deep Work"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Category
                </label>
                <select
                  value={newHabitCategory}
                  onChange={(e) => setNewHabitCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                >
                  <option value="Learning">Learning & Skill</option>
                  <option value="Mind">Mind & Journaling</option>
                  <option value="Health">Health & Fitness</option>
                  <option value="Wellness">Wellness & Sleep</option>
                  <option value="Creativity">Creativity & Design</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Accent Color
                </label>
                <div className="flex items-center gap-2">
                  {['#A855F7', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#6366F1'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewHabitColor(color)}
                      className={`w-6 h-6 rounded-full transition-transform ${newHabitColor === color ? 'scale-125 ring-2 ring-purple-300' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddHabitModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl shadow-xs"
                >
                  Save Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Define Skill Modal */}
      {showEditSkillModal && (
        <div className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-1">
              Define This Month's Skill
            </h3>
            <p className="text-xs text-[#897793] mb-4">
              Set the core ability you are focusing on right now.
            </p>

            <form onSubmit={handleQuickSaveSkill} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Skill Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. English, Python, Public Speaking"
                  value={quickSkillName}
                  onChange={(e) => setQuickSkillName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden font-bold text-[#6D28D9]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Learning Goal
                </label>
                <textarea
                  rows={2}
                  placeholder="What is your main target for this month?"
                  value={quickGoal}
                  onChange={(e) => setQuickGoal(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] mb-1">
                  Target Study Hours (Month)
                </label>
                <input
                  type="number"
                  min="5"
                  max="200"
                  value={quickTargetHours}
                  onChange={(e) => setQuickTargetHours(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditSkillModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl shadow-xs"
                >
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#20182E] rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] dark:border-[#46365C] shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0E6F5] dark:border-[#382C4E] mb-3">
              <h3 className="text-base font-bold text-[#4B3953] dark:text-[#FAF5FF] font-title">
                {editingPlanId ? "Edit Today's Plan Block" : "Add to Today's Plan"}
              </h3>
              {editingPlanId && (
                <button
                  type="button"
                  onClick={() => {
                    deleteScheduleItem(editingPlanId);
                    setShowPlanModal(false);
                  }}
                  className="text-xs text-rose-500 hover:text-rose-700 flex items-center gap-1 font-medium cursor-pointer"
                  title="Delete this block"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSavePlan} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#665370] dark:text-[#C5B5D8] mb-1">
                  Time (e.g. 13:00 to 15:00, or 08:00 AM)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 13:00 to 15:00"
                  value={planTime}
                  onChange={(e) => handleTimeChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-[#2A1F3D] border border-[#DECDE7] dark:border-[#4B3868] text-[#4E3C56] dark:text-[#FAF5FF] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] dark:text-[#C5B5D8] mb-1">
                  Activity Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. English listening podcast"
                  value={planTitle}
                  onChange={(e) => setPlanTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-[#2A1F3D] border border-[#DECDE7] dark:border-[#4B3868] text-[#4E3C56] dark:text-[#FAF5FF] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#665370] dark:text-[#C5B5D8] mb-1">
                  Duration (e.g. 2 hrs, 45 mins)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2 hrs, 45 mins, 2H"
                  value={planDuration}
                  onChange={(e) => setPlanDuration(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-[#2A1F3D] border border-[#DECDE7] dark:border-[#4B3868] text-[#4E3C56] dark:text-[#FAF5FF] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
                {/* Quick Presets */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {['30 mins', '45 mins', '1 hr', '1.5 hrs', '2 hrs', '3 hrs'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPlanDuration(preset)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                        planDuration === preset
                          ? 'bg-[#A855F7] text-white border-[#A855F7]'
                          : 'bg-[#FAF5FD] dark:bg-[#2F2144] text-[#7E6A8F] dark:text-[#B5A5CA] border-[#E8DEF2] dark:border-[#49375F] hover:bg-purple-100'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#F0E6F5] dark:border-[#382C4E]">
                <button
                  type="button"
                  onClick={() => setShowPlanModal(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87] dark:text-[#A796B8] hover:text-[#5F4B6E] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl cursor-pointer shadow-xs"
                >
                  {editingPlanId ? "Save Changes" : "Add Block"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {showAddNote && (
        <div className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] shadow-2xl">
            <h3 className="text-base font-bold text-[#4B3953] font-title mb-2">
              Add a Cozy Note
            </h3>
            <form onSubmit={handleAddNote} className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Write a sweet reminder or thought..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#DECDE7] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddNote(false)}
                  className="px-3 py-1.5 text-xs text-[#7D6B87]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Quick Log Focus Time Modal */}
      {showLogTimeModal && (
        <div className="fixed inset-0 bg-purple-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#20182E] rounded-3xl p-6 w-full max-w-sm border border-[#EADDF0] dark:border-[#46365C] shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0E6F5] dark:border-[#382C4E] mb-3">
              <h3 className="text-base font-bold text-[#4B3953] dark:text-[#FAF5FF] font-title">
                Log Focus / Study Time ♡
              </h3>
              <button
                type="button"
                onClick={() => setShowLogTimeModal(false)}
                className="text-[#9C8AA6] hover:text-[#554160] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-[#7A6686] dark:text-[#BCAECB]">
                Choose a quick preset or type hours to record on today's weekly study chart:
              </p>

              {/* Quick Presets */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '+30m', val: 0.5 },
                  { label: '+1h', val: 1.0 },
                  { label: '+1.5h', val: 1.5 },
                  { label: '+2h', val: 2.0 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      logStudyTime(preset.val);
                      firePastelConfetti();
                      setShowLogTimeModal(false);
                    }}
                    className="py-2 px-1 text-center bg-[#FAF5FD] dark:bg-[#2F2144] hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-[#E8DEF2] dark:border-[#49375F] text-[#7E22CE] dark:text-purple-300 font-bold text-xs rounded-xl transition-all cursor-pointer shadow-2xs hover:scale-105"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = parseFloat(customLogHours);
                  if (val > 0) {
                    logStudyTime(val);
                    firePastelConfetti();
                    setShowLogTimeModal(false);
                  }
                }}
                className="space-y-3 pt-2 border-t border-[#F5ECF8] dark:border-[#382C4E]"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#665370] dark:text-[#C5B5D8] mb-1">
                    Custom Hours (e.g. 1.25, 3)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="24"
                    value={customLogHours}
                    onChange={(e) => setCustomLogHours(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-[#2A1F3D] border border-[#DECDE7] dark:border-[#4B3868] text-[#4E3C56] dark:text-[#FAF5FF] rounded-xl focus:border-[#A855F7] focus:outline-hidden"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowLogTimeModal(false)}
                    className="px-3 py-1.5 text-xs text-[#7D6B87] dark:text-[#A798B7] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#A855F7] hover:bg-[#9333EA] rounded-xl shadow-xs cursor-pointer"
                  >
                    Add Hours
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
