const fs = require('fs');
const path = require('path');

const topics = {
  mindfulness: [
    {
      id: "5-minute-meditation",
      title: "The 5-Minute Morning Meditation",
      readTime: "4 min read",
      content: `Starting your day with just five minutes of meditation can transform your entire outlook... (This is the original article content. Real content will be filled by the user daily.)\n\n**Action Step:** Set an alarm 5 minutes earlier.`
    },
    {
      id: "stop-overthinking",
      title: "How to Stop Overthinking",
      readTime: "5 min read",
      content: `Overthinking is the art of creating problems that don't exist... (This is the original article content. Real content will be filled by the user daily.)\n\n**Action Step:** Try the 5-4-3-2-1 technique.`
    },
    {
      id: "digital-detox",
      title: "The Digital Detox Guide",
      readTime: "5 min read",
      content: `The average person checks their phone 96 times per day... (This is the original article content. Real content will be filled by the user daily.)\n\n**Action Step:** Charge phone in a different room.`
    }
  ],
  productivity: [
    {
      id: "two-minute-rule",
      title: "The 2-Minute Rule",
      readTime: "3 min read",
      content: `If a task takes less than two minutes to complete, do it immediately...`
    },
    {
      id: "deep-work",
      title: "Deep Work: A Practical Guide",
      readTime: "6 min read",
      content: `In a world of constant pings, the ability to focus deeply is rare...`
    },
    {
      id: "second-brain",
      title: "How to Build a Second Brain",
      readTime: "5 min read",
      content: `Your brain is for having ideas, not storing them...`
    }
  ],
  fitness: [
    {
      id: "bodyweight-routine",
      title: "Beginner's Bodyweight Routine",
      readTime: "5 min read",
      content: `You don't need a gym membership. Your own body is enough...\n\n| Exercise | Reps | Rest |\n|----------|------|------|\n| Push-ups | 10 | 30s |\n| Squats | 15 | 30s |`
    },
    {
      id: "science-of-sleep",
      title: "The Science of Sleep",
      readTime: "5 min read",
      content: `Sleep is the single most effective thing you can do to reset your brain...`
    },
    {
      id: "nutrition-basics",
      title: "Nutrition Basics for Busy People",
      readTime: "4 min read",
      content: `Nutrition doesn't have to be complicated. Use the 80/20 principle...`
    }
  ],
  wealth: [
    {
      id: "budget-rule",
      title: "The 50/30/20 Budget Rule",
      readTime: "4 min read",
      content: `If budgeting feels overwhelming, the 50/30/20 rule simplifies everything...`
    },
    {
      id: "compound-interest",
      title: "Compound Interest Explained",
      readTime: "4 min read",
      content: `Compound interest is the most powerful wealth-building force...`
    },
    {
      id: "side-hustle",
      title: "Side Hustle Starter Guide",
      readTime: "5 min read",
      content: `A side hustle isn't just about extra money — it's about building skills...`
    }
  ]
};

// Generate 17 more filler articles per topic to reach 20 total.
const generateArticles = () => {
  for (const topicId of Object.keys(topics)) {
    const existing = topics[topicId];
    for (let i = 4; i <= 20; i++) {
      existing.push({
        id: `${topicId}-article-${i}`,
        title: `${topicId.charAt(0).toUpperCase() + topicId.slice(1)} Article ${i}`,
        readTime: "4 min read",
        content: `This is a placeholder for Article ${i} in the ${topicId} topic.\n\nYou can easily replace this content in the \`public/data/${topicId}.json\` file. We are provisioning 20 articles per topic to start with, allowing you to add 20 per day.`
      });
    }
    
    // Write to JSON file
    const filePath = path.join(__dirname, '..', 'public', 'data', `${topicId}.json`);
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    console.log(`Wrote ${existing.length} articles to ${filePath}`);
  }
};

generateArticles();
