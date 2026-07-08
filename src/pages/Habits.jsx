import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Flame, Target, Trophy } from 'lucide-react';
import HabitCard from '../components/HabitCard';

const STORAGE_KEY = 'evolvedself_habits';
const DATE_KEY = 'evolvedself_last_date';

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function loadHabits() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const lastDate = localStorage.getItem(DATE_KEY);
    const today = getToday();
    let habits = stored ? JSON.parse(stored) : [];

    // If it's a new day, reset completions and update streaks
    if (lastDate && lastDate !== today) {
      habits = habits.map(h => ({
        ...h,
        streak: h.completed ? h.streak + 1 : 0,
        completed: false,
      }));
      localStorage.setItem(DATE_KEY, today);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } else if (!lastDate) {
      localStorage.setItem(DATE_KEY, today);
    }

    return habits;
  } catch {
    return [];
  }
}

function Habits() {
  const [habits, setHabits] = useState(loadHabits);
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabit.trim()) return;
    setHabits([
      ...habits,
      { id: Date.now(), name: newHabit.trim(), completed: false, streak: 0 },
    ]);
    setNewHabit('');
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const longestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak), 0) : 0;

  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>Habit Tracker | Evolved Self</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Build consistency and track your daily habits. Monitor your progress and build streaks to become the best version of yourself." />
      </Helmet>
      <div className="page-header">
        <h1>Daily Habit Tracker</h1>
        <p>Build consistency one day at a time. Your data is saved locally in your browser.</p>
      </div>

      <div className="habits-stats">
        <div className="stat-card">
          <Target size={24} className="stat-icon" />
          <div className="stat-value">{completedCount}/{totalCount}</div>
          <div className="stat-label">Completed Today</div>
        </div>
        <div className="stat-card">
          <div className="progress-ring-container">
            <svg className="progress-ring" viewBox="0 0 80 80">
              <circle className="progress-ring-bg" cx="40" cy="40" r="34" />
              <circle
                className="progress-ring-fill"
                cx="40" cy="40" r="34"
                strokeDasharray={`${2 * Math.PI * 34}`}
                strokeDashoffset={`${2 * Math.PI * 34 * (1 - progress / 100)}`}
              />
            </svg>
            <span className="progress-ring-text">{progress}%</span>
          </div>
          <div className="stat-label">Daily Progress</div>
        </div>
        <div className="stat-card">
          <Flame size={24} className="stat-icon streak-icon" />
          <div className="stat-value">{longestStreak}</div>
          <div className="stat-label">Best Streak</div>
        </div>
      </div>

      <form className="habit-form" onSubmit={addHabit}>
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a new habit (e.g., Meditate 5 min)"
          className="habit-input"
          maxLength={50}
        />
        <button 
          type="submit" 
          className="btn-primary habit-add-btn"
          aria-label="Add new habit"
        >
          <Plus size={18} /> Add
        </button>
      </form>

      <div className="habits-list">
        {habits.length === 0 ? (
          <div className="habits-empty">
            <Trophy size={48} />
            <h3>No habits yet</h3>
            <p>Add your first habit above to start building consistency!</p>
          </div>
        ) : (
          habits.map(h => (
            <HabitCard
              key={h.id}
              habit={h}
              onToggle={toggleHabit}
              onDelete={deleteHabit}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Habits;
