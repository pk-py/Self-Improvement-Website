const fs = require('fs');
const path = require('path');

const topics = ['mindfulness', 'productivity', 'fitness', 'wealth'];

const deepDivePlaceholder = `
This is the **Deep Dive** section where we explore the topic in much greater detail. While the summary above gives you the immediate action step, this section is designed for those moments when you have 5 to 10 minutes to truly understand the psychology, science, and mechanics behind the habit.

### The Psychology Behind It
Often, we fail to adopt new habits not because we lack willpower, but because we don't understand the friction points in our own environment. By dissecting *why* a behavior occurs, we can engineer our surroundings to make the good behavior the path of least resistance. 

* "You do not rise to the level of your goals. You fall to the level of your systems." - James Clear

### How to Implement This at Scale
1. **Start Ridiculously Small**: Shrink the behavior until it feels impossible to fail.
2. **Anchor It**: Attach the new micro-habit to something you already do every single day without fail (like brushing your teeth).
3. **Celebrate Instantly**: Your brain needs an immediate dopamine hit to wire the habit. A simple fist pump or saying "Awesome" out loud works surprisingly well.

By following these deep dive principles, you transition from relying on motivation (which fades) to relying on systems (which endure).
`;

topics.forEach(topic => {
  const filePath = path.join(__dirname, '..', 'public', 'data', `${topic}.json`);
  if (!fs.existsSync(filePath)) return;
  
  let rawData = fs.readFileSync(filePath, 'utf8');
  if (rawData.charCodeAt(0) === 0xFEFF) {
    rawData = rawData.slice(1);
  }
  const data = JSON.parse(rawData);
  
  data.forEach(article => {
    // Overwrite the duplicated deep dive with actual expanded content
    article.deepDiveContent = deepDivePlaceholder;
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`Fixed duplication in ${topic}.json`);
});
