const fs = require('fs');
const path = require('path');

const keywords = {
  mindfulness: [
    "What is the difference between mindfulness and meditation?",
    "Is mindfulness a religious practice?",
    "Am I doing this right? / Do I have to clear my mind?",
    "What do I do when my mind wanders?",
    "How can mindfulness help with stress or anxiety?"
  ],
  productivity: [
    "How do I prioritize my tasks when everything feels urgent?",
    "How can I stop procrastinating and actually get started?",
    "How do I manage unexpected interruptions?",
    "How can I spend less time in my inbox?",
    "Why am I so unproductive lately?"
  ],
  fitness: [
    "How often should I exercise and how long should a workout be?",
    "What are the best exercises for weight loss?",
    "Will lifting weights make me bulky?",
    "How much protein do I need to build muscle?",
    "What should I eat before and after a workout?"
  ],
  wealth: [
    "How do I create a budget and stick to it?",
    "Do I really need an emergency fund?",
    "What is the best way to pay off debt?",
    "Should I be investing or paying down debt first?",
    "What is inflation and how does it affect me?"
  ]
};

const dataDir = path.join(__dirname, '..', 'public', 'data');
const topics = ['mindfulness', 'productivity', 'fitness', 'wealth'];

// Load all articles to build the linking index
let allArticles = [];
topics.forEach(topic => {
  let rawData = fs.readFileSync(path.join(dataDir, `${topic}.json`), 'utf8');
  if (rawData.charCodeAt(0) === 0xFEFF) rawData = rawData.slice(1);
  const data = JSON.parse(rawData);
  data.forEach(a => {
    allArticles.push({
      topicId: topic,
      articleId: a.id,
      title: a.title
    });
  });
});

// Process each file
topics.forEach(topic => {
  const filePath = path.join(dataDir, `${topic}.json`);
  let rawData = fs.readFileSync(filePath, 'utf8');
  if (rawData.charCodeAt(0) === 0xFEFF) rawData = rawData.slice(1);
  const data = JSON.parse(rawData);

  data.forEach((article, index) => {
    let md = article.deepDiveContent;

    // 1. SEO Keyword Injection
    // Replace the first '## ' or '### ' with a highly searched long-tail keyword
    const keywordList = keywords[topic];
    const randomKeyword = keywordList[index % keywordList.length];
    
    // Find the first H2 or H3 and replace it, OR prepend if none found
    if (md.includes('## ')) {
      md = md.replace(/##\s+[^\n]+/, `## ${randomKeyword}`);
    } else {
      md = `## ${randomKeyword}\n\n` + md;
    }

    // 2. Internal Linking
    // Pick 3 random articles that are NOT this one
    const related = [];
    while (related.length < 3) {
      const randIndex = Math.floor(Math.random() * allArticles.length);
      const candidate = allArticles[randIndex];
      if (candidate.articleId !== article.id && !related.find(r => r.articleId === candidate.articleId)) {
        related.push(candidate);
      }
    }

    let linkingSection = `\n\n---\n\n### Related Topics\n`;
    related.forEach(r => {
      linkingSection += `- [${r.title}](/topics/${r.topicId}/${r.articleId})\n`;
    });

    // Remove old related topics section if it exists so we don't duplicate
    if (md.includes('### Related Topics')) {
      md = md.split('### Related Topics')[0];
    }
    
    article.deepDiveContent = md + linkingSection;
  });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`Processed Phase 2 for ${topic}.json`);
});
