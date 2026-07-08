import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Sparkles, Clock } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import libraryData from '../data/library';
import './Library.css';

function Library() {
  const [activeTab, setActiveTab] = useState('books'); // 'books' or 'wisdom'
  const [selectedItem, setSelectedItem] = useState(null);

  const currentData = activeTab === 'books' ? libraryData.books : libraryData.wisdom;

  if (selectedItem) {
    return (
      <div className="page-transition page-content">
        <Helmet>
          <title>{selectedItem.title} | {activeTab === 'books' ? 'Book Summaries' : 'Ancient Wisdom'} | Evolved Self</title>
          <meta name="description" content={activeTab === 'books' ? selectedItem.summary.substring(0, 150) + '...' : selectedItem.content.substring(0, 150) + '...'} />
        </Helmet>
        <div className="article-header">
          <button 
            className="btn-secondary" 
            onClick={() => setSelectedItem(null)}
            aria-label="Go back to library"
          >
            ← Back to Library
          </button>
          <div className="article-meta">
            <span className="article-topic-badge" style={{ backgroundColor: activeTab === 'books' ? '#3b82f620' : '#8b5cf620', color: activeTab === 'books' ? '#3b82f6' : '#8b5cf6' }}>
              {activeTab === 'books' ? 'Book Summary' : 'Ancient Wisdom'}
            </span>
            {selectedItem.readTime && (
              <span className="article-read-time"><Clock size={14} /> {selectedItem.readTime}</span>
            )}
          </div>
          <h1>{selectedItem.icon || selectedItem.coverEmoji} {selectedItem.title}</h1>
          <p className="library-subtitle">
            {activeTab === 'books' ? `By ${selectedItem.author} (${selectedItem.year})` : selectedItem.origin}
          </p>
        </div>
        <div className="article-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {activeTab === 'books' ? selectedItem.summary : selectedItem.content}
          </ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>Library of Wisdom | Evolved Self</title>
        <meta name="description" content="Browse our curated collection of book summaries and timeless ancient wisdom." />
      </Helmet>
      <div className="page-header">
        <h1>Library of Wisdom</h1>
        <p>Curated book summaries and timeless ancient wisdom to elevate your mind.</p>
      </div>

      <div className="library-tabs">
        <button 
          className={`library-tab-btn ${activeTab === 'books' ? 'active' : ''}`}
          onClick={() => setActiveTab('books')}
        >
          <BookOpen size={20} />
          Book Summaries
        </button>
        <button 
          className={`library-tab-btn ${activeTab === 'wisdom' ? 'active' : ''}`}
          onClick={() => setActiveTab('wisdom')}
        >
          <Sparkles size={20} />
          Ancient Wisdom
        </button>
      </div>

      <div className="card-grid library-grid">
        {currentData.map((item) => (
          <div 
            key={item.id} 
            className="card library-card"
            onClick={() => setSelectedItem(item)}
          >
            <div className="library-card-icon">
              {item.coverEmoji || item.icon}
            </div>
            <h3>{item.title}</h3>
            <p className="library-card-meta">
              {activeTab === 'books' ? `By ${item.author}` : item.origin}
            </p>
            <p className="library-card-tagline">
              {item.tagline || item.theme}
            </p>
            <span className="read-more">
              {activeTab === 'books' ? 'Read Summary' : 'Read Wisdom'} →
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Library;
