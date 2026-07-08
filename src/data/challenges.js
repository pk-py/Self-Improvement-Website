const challenges = [
  { id: 1, text: "Drink a full glass of water immediately upon waking up.", duration: "1 min" },
  { id: 2, text: "Write down 3 things you are deeply grateful for right now.", duration: "3 min" },
  { id: 3, text: "Do the 4-7-8 Breathing Exercise for 2 minutes to center your mind.", duration: "2 min" },
  { id: 4, text: "Go for a 10-minute walk outside without looking at your phone.", duration: "10 min" },
  { id: 5, text: "Read one chapter or article about a new topic.", duration: "15 min" },
  { id: 6, text: "Do 20 push-ups (or knee push-ups) to get your blood flowing.", duration: "2 min" },
  { id: 7, text: "Send a message of appreciation to someone you care about.", duration: "2 min" },
  { id: 8, text: "Declutter your workspace or one small area of your home.", duration: "5 min" },
  { id: 9, text: "Write down your single most important priority for tomorrow.", duration: "1 min" },
  { id: 10, text: "Stretch your body (neck, shoulders, legs) for 5 continuous minutes.", duration: "5 min" },
  { id: 11, text: "Abstain from all social media and news for the next 4 hours.", duration: "4 hrs" },
  { id: 12, text: "Review your monthly budget and track yesterday's expenses.", duration: "5 min" },
  { id: 13, text: "Take a cold shower (or turn the water cold for the last 30 seconds).", duration: "1 min" },
  { id: 14, text: "Sit in complete silence without any distractions for 5 minutes.", duration: "5 min" },
];

export function getDailyChallenge() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const diff = new Date() - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  
  return challenges[dayOfYear % challenges.length];
}

export default challenges;
