import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Brain, Zap, Dumbbell, TrendingUp, ArrowRight } from 'lucide-react';
import articles from '../data/articles';

const iconMap = { Brain, Zap, Dumbbell, TrendingUp };

function Topics() {
  const categories = Object.entries(articles);

  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>Explore Topics | Evolved Self</title>
        <meta name="description" content="Explore topics like mindfulness, productivity, fitness, and wealth building to master every area of your life." />
      </Helmet>
      <div className="page-header">
        <h1>Explore Topics</h1>
        <p>Choose a topic to dive deep into actionable, research-backed content.</p>
      </div>

      <div className="card-grid topics-grid">
        {categories.map(([key, topic]) => {
          const Icon = iconMap[topic.icon];
          return (
            <Link to={`/topics/${key}`} key={key} className="card topic-card">
              <div className="topic-icon" style={{ backgroundColor: topic.color + '20', color: topic.color }}>
                {Icon && <Icon size={32} />}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <span className="topic-article-count">20+ articles</span>
              <span className="read-more">
                Read Articles <ArrowRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Topics;
