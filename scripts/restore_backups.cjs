const fs = require('fs');
const path = require('path');
const readline = require('readline');

const backups = [
  { topic: 'mindfulness', id: '4be2472d-2fa7-4626-88f8-3a5b61aad210' },
  { topic: 'productivity', id: '85360ce0-2d9e-4f2b-9778-79490d21a0fc' },
  { topic: 'fitness', id: '724a33ae-f65b-4efa-aafe-ec5bae85e186' },
  { topic: 'wealth', id: '739b8998-72fb-443f-883b-dd4b800d151e' }
];

async function processBackups() {
  for (const backup of backups) {
    const logPath = `C:/Users/panka/.gemini/antigravity/brain/${backup.id}/.system_generated/logs/transcript.jsonl`;
    const dataPath = path.join(__dirname, '..', 'public', 'data', `${backup.topic}.json`);
    
    if (!fs.existsSync(logPath) || !fs.existsSync(dataPath)) {
      console.log(`Skipping ${backup.topic} - file not found`);
      continue;
    }

    let backupArticles = null;
    const fileStream = fs.createReadStream(logPath);
    const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

    for await (const line of rl) {
      if (line.includes('write_to_file') && line.includes('CodeContent')) {
        try {
          const step = JSON.parse(line);
          if (step.tool_calls) {
            for (const tool of step.tool_calls) {
              if (tool.function && tool.function.name === 'default_api:write_to_file') {
                const args = JSON.parse(tool.function.arguments);
                if (args.CodeContent) {
                  const content = JSON.parse(args.CodeContent);
                  if (Array.isArray(content) && content.length > 0 && content[0].content) {
                    backupArticles = content;
                  }
                }
              }
            }
          }
        } catch (e) {
          // ignore parse errors
        }
      }
    }

    if (backupArticles) {
      let rawData = fs.readFileSync(dataPath, 'utf8');
      if (rawData.charCodeAt(0) === 0xFEFF) rawData = rawData.slice(1);
      const currentData = JSON.parse(rawData);
      
      // Merge
      currentData.forEach((article, index) => {
        if (backupArticles[index] && backupArticles[index].content) {
          article.deepDiveContent = backupArticles[index].content;
        }
      });
      
      fs.writeFileSync(dataPath, JSON.stringify(currentData, null, 2));
      console.log(`Successfully restored backup for ${backup.topic}.json!`);
    } else {
      console.log(`Failed to find backup content in logs for ${backup.topic}`);
    }
  }
}

processBackups().catch(console.error);
