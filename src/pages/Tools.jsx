import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Wind, Timer, Play, Pause, RotateCcw, Quote } from 'lucide-react';
import quotes, { getRandomQuote } from '../data/quotes';

function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle, inhale, hold, exhale
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const phases = [
    { name: 'inhale', label: 'Breathe In', duration: 4 },
    { name: 'hold', label: 'Hold', duration: 7 },
    { name: 'exhale', label: 'Breathe Out', duration: 8 },
  ];

  useEffect(() => {
    if (!isActive) return;

    let phaseIndex = 0;
    let timer = phases[0].duration;
    setPhase(phases[0].name);
    setSeconds(timer);

    intervalRef.current = setInterval(() => {
      timer -= 1;
      setSeconds(timer);

      if (timer <= 0) {
        phaseIndex = (phaseIndex + 1) % phases.length;
        timer = phases[phaseIndex].duration;
        setPhase(phases[phaseIndex].name);
        setSeconds(timer);
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const toggleBreathing = () => {
    if (isActive) {
      clearInterval(intervalRef.current);
      setPhase('idle');
      setSeconds(0);
    }
    setIsActive(!isActive);
  };

  const currentPhase = phases.find(p => p.name === phase);

  return (
    <div className="tool-card breathing-tool">
      <div className="tool-header">
        <Wind size={28} />
        <h3>4-7-8 Breathing Exercise</h3>
      </div>
      <p className="tool-desc">A calming technique: inhale for 4s, hold for 7s, exhale for 8s.</p>

      <div className="breathing-container">
        <div className={`breathing-circle ${phase}`}>
          <div className="breathing-inner">
            {phase === 'idle' ? (
              <span className="breathing-label">Ready</span>
            ) : (
              <>
                <span className="breathing-label">{currentPhase?.label}</span>
                <span className="breathing-timer">{seconds}s</span>
              </>
            )}
          </div>
        </div>
      </div>

      <button className="btn-primary tool-btn" onClick={toggleBreathing}>
        {isActive ? <><Pause size={16} /> Stop</> : <><Play size={16} /> Start</>}
      </button>
    </div>
  );
}

function PomodoroTimer() {
  const [mode, setMode] = useState('focus'); // focus, break
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  const durations = { focus: 25 * 60, break: 5 * 60 };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);

          // Play a subtle notification sound
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 440;
            gain.gain.value = 0.3;
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);
            osc.stop(ctx.currentTime + 1);
          } catch {}

          if (mode === 'focus') {
            setSessions(s => s + 1);
            setMode('break');
            return durations.break;
          } else {
            setMode('focus');
            return durations.focus;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMode('focus');
    setTimeLeft(durations.focus);
  };

  const minutes = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = 1 - timeLeft / durations[mode];

  return (
    <div className="tool-card pomodoro-tool">
      <div className="tool-header">
        <Timer size={28} />
        <h3>Pomodoro Timer</h3>
      </div>
      <p className="tool-desc">25 min focus, 5 min break. Stay in the zone.</p>

      <div className="pomodoro-display">
        <svg className="pomodoro-ring" viewBox="0 0 160 160">
          <circle className="pomodoro-ring-bg" cx="80" cy="80" r="70" />
          <circle
            className="pomodoro-ring-fill"
            cx="80" cy="80" r="70"
            strokeDasharray={`${2 * Math.PI * 70}`}
            strokeDashoffset={`${2 * Math.PI * 70 * (1 - progress)}`}
            style={{ stroke: mode === 'focus' ? '#3b82f6' : '#10b981' }}
          />
        </svg>
        <div className="pomodoro-time">
          <span className="pomodoro-mode">{mode === 'focus' ? 'Focus' : 'Break'}</span>
          <span className="pomodoro-clock">
            {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="pomodoro-controls">
        <button className="btn-primary tool-btn" onClick={toggleTimer}>
          {isRunning ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {timeLeft === durations[mode] ? 'Start' : 'Resume'}</>}
        </button>
        <button className="btn-secondary tool-btn" onClick={resetTimer}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <p className="pomodoro-sessions">Sessions completed: {sessions}</p>
    </div>
  );
}

function QuoteBrowser() {
  const [quote, setQuote] = useState(getRandomQuote());

  return (
    <div className="tool-card quote-browser-tool">
      <div className="tool-header">
        <Quote size={28} />
        <h3>Inspiration Engine</h3>
      </div>
      <p className="tool-desc">Browse our collection of {quotes.length} curated quotes.</p>

      <div className="quote-browser-display">
        <blockquote>"{quote.text}"</blockquote>
        <cite>— {quote.author}</cite>
      </div>

      <button 
        className="btn-primary tool-btn" 
        onClick={() => setQuote(getRandomQuote())}
        aria-label="Load next quote"
      >
        Next Quote
      </button>
    </div>
  );
}

function Tools() {
  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>Interactive Tools | Evolved Self</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Use our free interactive tools like the 4-7-8 Breathing Exercise, Pomodoro Timer, and Inspiration Engine to enhance your daily routine." />
      </Helmet>
      <div className="page-header">
        <h1>Interactive Tools</h1>
        <p>Practical tools to support your daily growth routine.</p>
      </div>

      <div className="tools-grid">
        <BreathingExercise />
        <PomodoroTimer />
        <QuoteBrowser />
      </div>
    </div>
  );
}

export default Tools;
