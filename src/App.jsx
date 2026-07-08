import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DynamicBackground from './components/DynamicBackground';
import { Helmet } from 'react-helmet-async';
import './index.css';

const Home = lazy(() => import('./pages/Home'));
const Topics = lazy(() => import('./pages/Topics'));
const TopicDetail = lazy(() => import('./pages/TopicDetail'));
const Habits = lazy(() => import('./pages/Habits'));
const Tools = lazy(() => import('./pages/Tools'));
const Library = lazy(() => import('./pages/Library'));
const About = lazy(() => import('./pages/About'));
const Account = lazy(() => import('./pages/Account'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <Router>
      <Helmet>
        <html lang="en" />
        <title>Evolved Self | Master Your Life</title>
        <meta name="description" content="Discover actionable insights, build life-changing habits, and access interactive tools to elevate your life every single day." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Evolved Self | Master Your Life" />
        <meta property="og:description" content="Discover actionable insights, build life-changing habits, and access interactive tools to elevate your life every single day." />
        <meta property="og:image" content="https://evolvedself.app/og-image.png" />
        <meta property="og:url" content="https://evolvedself.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Evolved Self | Master Your Life" />
        <meta name="twitter:description" content="Discover actionable insights, build life-changing habits, and access interactive tools to elevate your life every single day." />
        <meta name="twitter:image" content="https://evolvedself.app/og-image.png" />
      </Helmet>
      <DynamicBackground />
      <div style={{ position: 'relative', zIndex: 10, width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', color: '#94a3b8' }}>Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/topics" element={<Topics />} />
              <Route path="/topics/:topicId" element={<TopicDetail />} />
              <Route path="/topics/:topicId/:articleId" element={<TopicDetail />} />
              <Route path="/habits" element={<Habits />} />
              <Route path="/tools" element={<Tools />} />
              <Route path="/library" element={<Library />} />
              <Route path="/about" element={<About />} />
              <Route path="/account" element={<Account />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
