import { useEffect, useRef } from 'react';
import './index.css';

function App() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1
    });

    cardsRef.current.forEach(card => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach(card => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="logo">Elevate.</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#topics">Topics</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>

      <header id="home" className="hero">
        <div className="hero-content">
          <h1>Become the Best Version of Yourself</h1>
          <p>Discover actionable insights, habits, and mindsets to elevate your life.</p>
          <a href="#topics" className="btn-primary">Start Exploring</a>
        </div>
      </header>

      <section id="topics" className="topics-section">
        <h2>Explore Topics</h2>
        <div className="card-grid">
          <div className="card" ref={el => cardsRef.current[0] = el}>
            <h3>Mindfulness</h3>
            <p>Learn how to stay present and reduce anxiety through daily meditation and mindful living.</p>
            <a href="#" className="read-more">Read More →</a>
          </div>
          <div className="card" ref={el => cardsRef.current[1] = el}>
            <h3>Productivity</h3>
            <p>Master your time, build effective systems, and achieve your goals with less stress.</p>
            <a href="#" className="read-more">Read More →</a>
          </div>
          <div className="card" ref={el => cardsRef.current[2] = el}>
            <h3>Fitness</h3>
            <p>Build a resilient body and mind through consistent exercise and healthy habits.</p>
            <a href="#" className="read-more">Read More →</a>
          </div>
          <div className="card" ref={el => cardsRef.current[3] = el}>
            <h3>Wealth Building</h3>
            <p>Understand the principles of financial independence and smart investing.</p>
            <a href="#" className="read-more">Read More →</a>
          </div>
        </div>
      </section>

      <footer id="about">
        <div className="footer-content">
          <h2>Elevate.</h2>
          <p>Dedicated to helping you grow every single day.</p>
          <p>&copy; 2026 Elevate. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
