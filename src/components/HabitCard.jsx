import { Check, Flame } from 'lucide-react';

function HabitCard({ habit, onToggle, onDelete }) {
  return (
    <div className={`habit-card ${habit.completed ? 'habit-completed' : ''}`}>
      <button
        className="habit-check"
        onClick={() => onToggle(habit.id)}
        aria-label={habit.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {habit.completed && <Check size={18} />}
      </button>
      <div className="habit-info">
        <span className="habit-name">{habit.name}</span>
        {habit.streak > 0 && (
          <span className="habit-streak">
            <Flame size={14} />
            {habit.streak} day streak
          </span>
        )}
      </div>
      <button
        className="habit-delete"
        onClick={() => onDelete(habit.id)}
        aria-label="Delete habit"
      >
        ×
      </button>
    </div>
  );
}

export default HabitCard;
