import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import topicsData from '../data/articles'; // this now contains just metadata
import LoginModal from '../components/LoginModal';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

function TopicDetail() {
  const { topicId, articleId } = useParams();
  const navigate = useNavigate();
  const topic = topicsData[topicId];
  
  const [articles, setArticles] = useState([]);
  const [readArticleIds, setReadArticleIds] = useState([]);
  const [selectedArticleId, setSelectedArticleId] = useState(articleId || null);
  const [isDeepDiveActive, setIsDeepDiveActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setSelectedArticleId(articleId || null);
  }, [articleId]);

  useEffect(() => {
    if (!topic) return;
    
    // Load read state
    try {
      const stored = localStorage.getItem('evolvedself_read_articles');
      if (stored) setReadArticleIds(JSON.parse(stored));
    } catch(e) {}

    // Fetch articles for topic with cache busting
    fetch(`/data/${topicId}.json?t=${new Date().getTime()}`)
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load articles", err);
        setLoading(false);
      });
  }, [topicId, topic]);

  if (!topic) {
    return (
      <div className="page-transition page-content">
        <div className="page-header">
          <h1>Topic Not Found</h1>
          <Link to="/topics" className="btn-secondary"><ArrowLeft size={16} /> Back to Topics</Link>
        </div>
      </div>
    );
  }

  const handleMarkAsRead = (id) => {
    try {
      const newReadIds = [...new Set([...readArticleIds, id])];
      setReadArticleIds(newReadIds);
      localStorage.setItem('evolvedself_read_articles', JSON.stringify(newReadIds));
      navigate(`/topics/${topicId}`);
      setIsDeepDiveActive(false);
      window.scrollTo(0, 0);
    } catch(e) {}
  };

  if (selectedArticleId) {
    const article = articles.find(a => a.id === selectedArticleId);
    if (!article) return null;
    
    const isRead = readArticleIds.includes(article.id);
    
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": article.title,
      "description": article.content.substring(0, 150).replace(/[#*]/g, ''),
      "image": [
        "https://evolvedself.app/og-image.png"
      ],
      "author": {
        "@type": "Organization",
        "name": "Evolved Self"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Evolved Self",
        "logo": {
          "@type": "ImageObject",
          "url": "https://evolvedself.app/og-image.png"
        }
      }
    };
    
    return (
      <div className="page-transition page-content">
        <Helmet>
          <title>{article.title} | {topic.title} | Evolved Self</title>
          <meta name="description" content={article.content.substring(0, 150).replace(/[#*]/g, '') + '...'} />
          <link rel="canonical" href={`https://evolvedself.app/topics/${topicId}/${article.id}`} />
          <meta property="og:type" content="article" />
          <meta property="og:title" content={`${article.title} | ${topic.title} | Evolved Self`} />
          <meta property="og:description" content={article.content.substring(0, 150).replace(/[#*]/g, '') + '...'} />
          <meta property="og:url" content={`https://evolvedself.app/topics/${topicId}/${article.id}`} />
          <meta name="twitter:title" content={`${article.title} | ${topic.title} | Evolved Self`} />
          <meta name="twitter:description" content={article.content.substring(0, 150).replace(/[#*]/g, '') + '...'} />
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Helmet>
        <div className="article-header">
          <button className="btn-secondary" onClick={() => { navigate(`/topics/${topicId}`); setIsDeepDiveActive(false); }}>
            <ArrowLeft size={16} /> Back to Feed
          </button>
          <div className="article-meta">
            <span className="article-topic-badge" style={{ backgroundColor: topic.color + '20', color: topic.color }}>
              {topic.title}
            </span>
            <span className="article-read-time"><Clock size={14} /> {article.readTime}</span>
          </div>
          <h1>{article.title}</h1>
        </div>
        <div className="article-body">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({node, ...props}) => {
                if (props.href && props.href.startsWith('/')) {
                  return <Link to={props.href}>{props.children}</Link>;
                }
                return <a target="_blank" rel="noopener noreferrer" {...props} />;
              }
            }}
          >
            {article.content}
          </ReactMarkdown>

          {article.deepDiveContent && (
            <div className="deep-dive-section">
              <button 
                className="btn-deep-dive" 
                onClick={() => {
                  if (isDeepDiveActive) {
                    setIsDeepDiveActive(false);
                  } else {
                    if (currentUser) {
                      setIsDeepDiveActive(true);
                    } else {
                      setIsLoginModalOpen(true);
                    }
                  }
                }}
              >
                {isDeepDiveActive ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}
                {isDeepDiveActive ? 'Collapse Deep Dive' : 'Dive Deeper into this Topic'}
              </button>
              
              {isDeepDiveActive && (
                <div className="deep-dive-content fade-in">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: ({node, ...props}) => {
                        if (props.href && props.href.startsWith('/')) {
                          return <Link to={props.href}>{props.children}</Link>;
                        }
                        return <a target="_blank" rel="noopener noreferrer" {...props} />;
                      }
                    }}
                  >
                    {article.deepDiveContent}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="article-actions">
          <button 
            className={`btn-primary mark-read-btn ${isRead ? 'already-read' : ''}`} 
            onClick={() => handleMarkAsRead(article.id)}
          >
            {isRead ? <><CheckCircle size={18}/> Return to Feed</> : <><CheckCircle size={18}/> Mark as Read & Return</>}
          </button>
        </div>

        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)} 
          onSuccess={(user) => {
            setCurrentUser(user);
            setIsLoginModalOpen(false);
            setIsDeepDiveActive(true);
          }}
        />
      </div>
    );
  }

  // Remove early return for loading to prevent jumping

  const unreadArticles = articles.filter(a => !readArticleIds.includes(a.id));
  const readArticles = articles.filter(a => readArticleIds.includes(a.id));
  
  // Take top 5 unread
  const feedArticles = unreadArticles.slice(0, 5);

  return (
    <div className="page-transition page-content">
      <Helmet>
        <title>{topic.title} | Evolved Self</title>
        <meta name="description" content={topic.description} />
        <link rel="canonical" href={`https://evolvedself.app/topics/${topicId}`} />
        <meta property="og:title" content={`${topic.title} | Evolved Self`} />
        <meta property="og:description" content={topic.description} />
        <meta property="og:url" content={`https://evolvedself.app/topics/${topicId}`} />
        <meta name="twitter:title" content={`${topic.title} | Evolved Self`} />
        <meta name="twitter:description" content={topic.description} />
      </Helmet>
      <div className="page-header">
        <Link to="/topics" className="btn-secondary"><ArrowLeft size={16} /> All Topics</Link>
        <h1 style={{ color: topic.color }}>{topic.title}</h1>
        <p>{topic.description}</p>
      </div>

      <div className="article-feed-section">
        <h2>Up Next</h2>
        {loading ? (
          <div className="article-list">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-title"></div>
                <div className="skeleton-meta"></div>
                <div style={{ marginTop: '0.5rem' }}>
                  <div className="skeleton-text"></div>
                  <div className="skeleton-text"></div>
                  <div className="skeleton-text short"></div>
                </div>
              </div>
            ))}
          </div>
        ) : feedArticles.length === 0 ? (
          <p className="empty-feed-msg">You have read all available articles in this topic! Check back later for more.</p>
        ) : (
          <div className="article-list">
            {feedArticles.map((article) => (
              <Link
                to={`/topics/${topicId}/${article.id}`}
                key={article.id}
                className="article-card"
                onClick={() => { setIsDeepDiveActive(false); window.scrollTo(0, 0); }}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div className="article-card-content">
                  <h3>{article.title}</h3>
                  <span className="article-read-time"><Clock size={14} /> {article.readTime}</span>
                  <p>{article.content.substring(0, 150)}...</p>
                </div>
                <span className="read-more">Read Article →</span>
              </Link>
            ))}
          </div>
        )}

        {readArticles.length > 0 && (
          <div className="read-articles-section">
            <h2>Previously Read</h2>
            <div className="article-list read-list">
              {readArticles.map((article) => (
                <Link
                  to={`/topics/${topicId}/${article.id}`}
                  key={article.id}
                  className="article-card read-card"
                  onClick={() => { setIsDeepDiveActive(false); window.scrollTo(0, 0); }}
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <div className="article-card-content">
                    <h3 className="read-title"><CheckCircle size={16} className="read-check-icon"/> {article.title}</h3>
                    <span className="article-read-time"><Clock size={14} /> {article.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onSuccess={(user) => {
          setCurrentUser(user);
          setIsLoginModalOpen(false);
          setIsDeepDiveActive(true);
        }}
      />
    </div>
  );
}

export default TopicDetail;
