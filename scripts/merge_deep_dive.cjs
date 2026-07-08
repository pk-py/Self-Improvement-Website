const fs = require('fs');
const path = require('path');

const topics = ['mindfulness', 'productivity', 'fitness', 'wealth'];

// The original short content for the first 3 articles
const originalShortContent = {
  mindfulness: [
    `Starting your day with just five minutes of meditation can transform your entire outlook. You don't need a special cushion, incense, or a perfectly quiet room. All you need is yourself and the willingness to be still.\n\n**Your Action Step:** Set an alarm 5 minutes earlier than your usual wake-up time tomorrow.`,
    `Overthinking is the art of creating problems that don't exist. It's replaying conversations that already happened and rehearsing scenarios that probably never will.\n\n**Your Action Step:** Try the 5-4-3-2-1 grounding technique today.`,
    `The average person checks their phone 96 times per day. That's once every 10 minutes during waking hours. This constant digital stimulation is rewiring our brains for distraction.\n\n**Your Action Step:** Tonight, charge your phone in a different room than where you sleep.`
  ],
  productivity: [
    `If a task takes less than two minutes to complete, do it immediately. This deceptively simple rule is one of the most powerful productivity principles ever devised.\n\n**Your Action Step:** Find one 2-minute task right now and do it.`,
    `In a world of constant pings, notifications, and open-plan offices, the ability to focus deeply on cognitively demanding work is becoming rare.\n\n**Your Action Step:** Block out one 90-minute period tomorrow for deep work.`,
    `Your brain is for having ideas, not storing them. Building a "second brain" means creating a reliable external system to capture everything that matters.\n\n**Your Action Step:** Choose one notes app and commit to capturing every idea for 7 days.`
  ],
  fitness: [
    `You don't need a gym membership, fancy equipment, or even a lot of space. Your own body is the most versatile piece of exercise equipment you'll ever own.\n\n**Your Action Step:** Do one round of push-ups and squats right now.`,
    `Sleep is the single most effective thing you can do to reset your brain and body health each day. It is not a luxury — it is a biological necessity.\n\n**Your Action Step:** Set a bedtime alarm 8 hours before you need to wake up.`,
    `Nutrition doesn't have to be complicated. Forget fad diets. Focus on the 80/20 principle: eat whole, minimally processed foods 80% of the time.\n\n**Your Action Step:** Try the plate method for just one meal per day this week.`
  ],
  wealth: [
    `If budgeting feels overwhelming, the 50/30/20 rule simplifies everything into three buckets: 50% Needs, 30% Wants, 20% Savings.\n\n**Your Action Step:** Calculate your three budget numbers right now.`,
    `Compound interest is the most powerful wealth-building force available to ordinary people. It's interest on interest — creating an exponential growth curve.\n\n**Your Action Step:** Open an investment account this week and set up an automatic transfer.`,
    `A side hustle isn't just about extra money — it's about building skills, creating optionality, and reducing your dependence on a single income source.\n\n**Your Action Step:** Write down 3 skills you have that someone would pay for.`
  ]
};

topics.forEach(topic => {
  const filePath = path.join(__dirname, '..', 'public', 'data', `${topic}.json`);
  if (!fs.existsSync(filePath)) return;
  let rawData = fs.readFileSync(filePath, 'utf8');
  if (rawData.charCodeAt(0) === 0xFEFF) {
    rawData = rawData.slice(1);
  }
  const data = JSON.parse(rawData);
  
  data.forEach((article, index) => {
    // Move the huge text to deepDiveContent
    article.deepDiveContent = article.content;
    
    // Set the short text
    if (index < 3) {
      article.content = originalShortContent[topic][index];
      article.readTime = "1 min read";
    } else {
      // For the rest, provide a generic short punchy text
      article.content = `This is a highly actionable, short summary of the topic. It gives you the immediate dopamine hit and the single most important takeaway without wasting your time.\n\n**Your Action Step:** Take 60 seconds right now to apply this principle.`;
      article.readTime = "1 min read";
    }
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`Updated ${topic}.json with short content and deep dives.`);
});
