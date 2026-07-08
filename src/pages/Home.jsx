import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckSquare, Wrench, ArrowRight, Target, Plus, Check } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import QuoteWidget from '../components/QuoteWidget';
import { getDailyChallenge } from '../data/challenges';

function Home() {
  const [addedChallenge, setAddedChallenge] = useState(false);
  const challenge = getDailyChallenge();

  useEffect(() => {
    // Check if it's already in habits
    try {
      const stored = localStorage.getItem('evolvedself_habits');
      if (stored) {
        const habits = JSON.parse(stored);
        if (habits.find(h => h.name === challenge.text)) {
          setAddedChallenge(true);
        }
      }
    } catch(e) {}
  }, [challenge.text]);

  const handleAddChallenge = () => {
    try {
      const STORAGE_KEY = 'evolvedself_habits';
      const stored = localStorage.getItem(STORAGE_KEY);
      const habits = stored ? JSON.parse(stored) : [];
      
      if (!habits.find(h => h.name === challenge.text)) {
        habits.push({ id: Date.now(), name: challenge.text, completed: false, streak: 0 });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
      }
      setAddedChallenge(true);
    } catch(e) {
      console.error(e);
    }
  };
  const features = [
    {
      icon: <BookOpen size={28} />,
      title: 'Explore Topics',
      desc: 'Dive into mindfulness, productivity, fitness, and wealth building.',
      link: '/topics',
      color: '#8b5cf6',
    },
    {
      icon: <CheckSquare size={28} />,
      title: 'Track Habits',
      desc: 'Build consistency with an interactive daily habit tracker.',
      link: '/habits',
      color: '#10b981',
    },
    {
      icon: <Wrench size={28} />,
      title: 'Use Tools',
      desc: 'Breathing exercises, Pomodoro timer, and more.',
      link: '/tools',
      color: '#f59e0b',
    },
  ];

  return (
    <div className="page-transition">
      <Helmet>
        <title>Evolved Self | Master Your Life</title>
        <meta name="description" content="Discover actionable insights, build life-changing habits, and access interactive tools to elevate your life every single day." />
        <link rel="canonical" href="https://evolvedself.app/" />
        <meta property="og:url" content="https://evolvedself.app/" />
      </Helmet>
      <header className="hero">
        <div className="hero-content">
          <h1>Become the Best Version of Yourself</h1>
          <p>
            Discover actionable insights, build life-changing habits, and access
            interactive tools to elevate your life — every single day.
          </p>
          <Link to="/topics" className="btn-primary">
            Start Exploring
          </Link>
        </div>
      </header>

      <section className="challenge-section">
        <h2>Challenge of the Day</h2>
        <div className="daily-challenge-card">
          <div className="challenge-icon-wrapper">
            <Target size={32} className="challenge-icon" />
          </div>
          <div className="challenge-content">
            <p className="challenge-text">{challenge.text}</p>
            <span className="challenge-duration">Takes about {challenge.duration}</span>
          </div>
          <button 
            className={`btn-primary add-challenge-btn ${addedChallenge ? 'added' : ''}`}
            onClick={handleAddChallenge}
            disabled={addedChallenge}
            aria-label="Add challenge to habits"
          >
            {addedChallenge ? <><Check size={16}/> Added to Habits</> : <><Plus size={16}/> Add to Habits</>}
          </button>
        </div>
      </section>

      <section className="quote-section">
        <h2>Daily Inspiration</h2>
        <QuoteWidget />
      </section>

      <section className="features-section">
        <h2>What You'll Find Here</h2>
        <div className="card-grid">
          {features.map((f) => (
            <Link to={f.link} key={f.title} className="card feature-card">
              <div className="feature-icon" style={{ color: f.color }}>
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="read-more">
                Explore <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
