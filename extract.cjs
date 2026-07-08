const fs = require('fs');
const lines = fs.readFileSync('C:/Users/panka/.gemini/antigravity/brain/65a2426a-9c4b-4566-bf7a-b63bf53d3e7e/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');
lines.forEach(l => {
  if (l.includes('step_index":321')) {
    console.log(JSON.parse(l).content);
  }
});
