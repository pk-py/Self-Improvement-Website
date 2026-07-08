import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { topography, circuitBoard, graphPaper } from 'hero-patterns';
import './DynamicBackground.css';

function DynamicBackground() {
  const location = useLocation();
  const [colors, setColors] = useState(['#4c1d95', '#0891b2']);
  
  // Check if user wants to preview the thematic approach
  const isThematicPreview = new URLSearchParams(location.search).get('theme') === 'preview';

  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/habits')) {
      setColors(['#3b82f6', '#14b8a6']);
    } else if (path.startsWith('/library') || path.startsWith('/topics')) {
      setColors(['#a855f7', '#ec4899']);
    } else if (path.startsWith('/tools')) {
      setColors(['#10b981', '#0ea5e9']);
    } else {
      setColors(['#8b5cf6', '#06b6d4']);
    }
  }, [location.pathname]);

  // Determine which pattern to show
  let pattern = topography('#ffffff', 0.15); // Default Hybrid Pattern
  let showOrbs = true;

  if (isThematicPreview) {
    const path = location.pathname;
    if (path.startsWith('/habits')) {
      pattern = graphPaper('#ffffff', 0.15);
      showOrbs = false; // Just Grid
    } else if (path.startsWith('/library') || path.startsWith('/topics')) {
      pattern = circuitBoard('#ffffff', 0.15);
      showOrbs = false; // Neural Network Constellation
    } else if (path.startsWith('/tools')) {
      pattern = 'none';
      showOrbs = true; // Just Orbs
    } else {
      pattern = topography('#ffffff', 0.15);
      showOrbs = true; // The Hybrid (Topographic + Orbs)
    }
  }

  const bgStyle = {
    backgroundImage: pattern,
    backgroundSize: '600px 600px'
  };

  return (
    <div className="dynamic-background" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, overflow: 'hidden', pointerEvents: 'none', backgroundColor: '#0b1120' }}>
      {/* Floating Glassmorphism Orbs */}
      {showOrbs && (
        <>
          <div 
            className="bg-orb orb-1" 
            style={{ background: `radial-gradient(circle, ${colors[0]}, transparent 65%)` }}
          />
          <div 
            className="bg-orb orb-2" 
            style={{ background: `radial-gradient(circle, ${colors[1]}, transparent 65%)` }}
          />
        </>
      )}
      
      {/* Authentic Topography / Thematic Pattern */}
      <div className="bg-wavy-lines" style={bgStyle}></div>
    </div>
  );
}

export default DynamicBackground;
