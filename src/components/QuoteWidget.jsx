import { useState } from 'react';
import { getDailyQuote, getRandomQuote } from '../data/quotes';
import { RefreshCw, Quote } from 'lucide-react';

function QuoteWidget() {
  const [quote, setQuote] = useState(getDailyQuote());
  const [isSpinning, setIsSpinning] = useState(false);

  const handleShuffle = () => {
    setIsSpinning(true);
    setTimeout(() => {
      setQuote(getRandomQuote());
      setIsSpinning(false);
    }, 400);
  };

  return (
    <div className="quote-widget">
      <Quote size={32} className="quote-icon" />
      <blockquote className="quote-text">"{quote.text}"</blockquote>
      <cite className="quote-author">— {quote.author}</cite>
      <button
        className="quote-shuffle-btn"
        onClick={handleShuffle}
        aria-label="Get new quote"
      >
        <RefreshCw size={16} className={isSpinning ? 'spin' : ''} />
        New Quote
      </button>
    </div>
  );
}

export default QuoteWidget;
