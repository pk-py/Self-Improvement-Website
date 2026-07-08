const fs = require('fs');

async function main() {
    const origQuotes = [
      { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
      { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
      { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
      { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
      { text: "It is never too late to be what you might have been.", author: "George Eliot" },
      { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
      { text: "The mind is everything. What you think you become.", author: "Buddha" },
      { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
      { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
      { text: "Your life does not get better by chance, it gets better by change.", author: "Jim Rohn" },
      { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
      { text: "Act as if what you do makes a difference. It does.", author: "William James" },
      { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
      { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
      { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
      { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" },
      { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
      { text: "Happiness is not something readymade. It comes from your own actions.", author: "Dalai Lama" },
      { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
      { text: "You must be the change you wish to see in the world.", author: "Mahatma Gandhi" },
      { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
      { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
      { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
      { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
      { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
      { text: "With the new day comes new strength and new thoughts.", author: "Eleanor Roosevelt" },
      { text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", author: "Johann Wolfgang von Goethe" },
      { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
      { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
      { text: "The best revenge is massive success.", author: "Frank Sinatra" },
      { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
      { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
      { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
      { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
      { text: "Get busy living or get busy dying.", author: "Stephen King" },
      { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
      { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison" },
      { text: "The unexamined life is not worth living.", author: "Socrates" },
      { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
      { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
      { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
      { text: "If you look at what you have in life, you'll always have more.", author: "Oprah Winfrey" },
      { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
      { text: "The greatest wealth is to live content with little.", author: "Plato" },
      { text: "What we achieve inwardly will change outer reality.", author: "Plutarch" },
      { text: "The mind is its own place, and in itself can make a heaven of hell, a hell of heaven.", author: "John Milton" },
      { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
      { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
      { text: "The only way to discover the limits of the possible is to go beyond them into the impossible.", author: "Arthur C. Clarke" },
      { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
      { text: "The harder I work, the luckier I get.", author: "Gary Player" },
      { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
      { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson" },
      { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" }
    ];

    const response = await fetch('https://dummyjson.com/quotes?limit=1400');
    const data = await response.json();
    
    let additionalQuotes = [];
    let seenTexts = new Set(origQuotes.map(q => q.text));
    
    for (const q of data.quotes) {
        if (!seenTexts.has(q.quote)) {
            additionalQuotes.push({ text: q.quote, author: q.author });
            seenTexts.add(q.quote);
        }
        if (additionalQuotes.length === 310) {
            break;
        }
    }
    
    // Original quotes had 55! Let's check:
    console.log("Original quotes count: " + origQuotes.length);
    // Let's make sure we have exactly 365
    let needed = 365 - origQuotes.length;
    additionalQuotes = additionalQuotes.slice(0, needed);
    
    const allQuotes = [...origQuotes, ...additionalQuotes];
    
    const fileContent = `const quotes = [\n${allQuotes.map(q => `  { text: ${JSON.stringify(q.text)}, author: ${JSON.stringify(q.author)} }`).join(',\n')}\n];\n\nexport function getDailyQuote() {\n  const today = new Date();\n  const dayOfYear = Math.floor(\n    (today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)\n  );\n  return quotes[dayOfYear % quotes.length];\n}\n\nexport function getRandomQuote() {\n  return quotes[Math.floor(Math.random() * quotes.length)];\n}\n\nexport default quotes;\n`;

    fs.writeFileSync('src/data/quotes.js', fileContent);
    console.log('Successfully wrote ' + allQuotes.length + ' quotes.');
}
main().catch(console.error);
