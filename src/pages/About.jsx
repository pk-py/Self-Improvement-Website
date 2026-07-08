import { Heart, Target, Lightbulb, Users } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

function About() {
  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>About Evolved Self</title>
        <meta name="description" content="Learn about the mission behind Evolved Self, an open-source project dedicated to self-improvement." />
      </Helmet>
      <div className="page-header about-header">
        <h1>About Evolved Self</h1>
        <p className="about-tagline">
          We believe that small, consistent actions create extraordinary lives.
        </p>
      </div>

      <div className="about-story">
        <h2>Our Story</h2>
        <p>
          Evolved Self was born from a simple observation: the internet is overflowing with
          self-improvement advice, yet most people feel more overwhelmed than empowered.
          We set out to build something different — a platform that doesn't just tell you
          what to do, but actually helps you do it.
        </p>
        <p>
          Every article is written to be actionable. Every tool is designed to fit into
          your existing routine. We don't believe in life overhauls or "hustle culture."
          We believe in evolution — small, sustainable shifts that compound into
          remarkable transformation over time.
        </p>
      </div>

      <div className="about-values">
        <h2>What We Stand For</h2>
        <div className="card-grid">
          <div className="card about-card">
            <Target size={32} className="about-icon" style={{ color: '#3b82f6' }} />
            <h3>Actionability</h3>
            <p>
              Every piece of content ends with a concrete action step you can
              take today — not someday, not next month, today.
            </p>
          </div>
          <div className="card about-card">
            <Lightbulb size={32} className="about-icon" style={{ color: '#f59e0b' }} />
            <h3>Evidence-Based</h3>
            <p>
              We draw from behavioral science, neuroscience, and proven
              frameworks. No fads, no hype, no empty promises.
            </p>
          </div>
          <div className="card about-card">
            <Heart size={32} className="about-icon" style={{ color: '#ef4444' }} />
            <h3>Honesty</h3>
            <p>
              Real change is slow, messy, and rarely linear. We're transparent
              about the process — because you deserve the truth.
            </p>
          </div>
          <div className="card about-card">
            <Users size={32} className="about-icon" style={{ color: '#10b981' }} />
            <h3>Accessibility</h3>
            <p>
              Self-improvement shouldn't cost a fortune. Our tools and content
              are free and always will be.
            </p>
          </div>
        </div>
      </div>

      <div className="about-cta">
        <h2>Start Your Journey</h2>
        <p>
          You don't need to transform overnight. You just need to take one step today.
          Read one article. Track one habit. Take one deep breath. That's enough.
        </p>
      </div>
    </div>
  );
}

export default About;
