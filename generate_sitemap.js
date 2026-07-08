import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = 'https://evolvedself.app';
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(PUBLIC_DIR, 'data');
const SITEMAP_FILE = path.join(PUBLIC_DIR, 'sitemap.xml');

const staticRoutes = [
  '/',
  '/topics',
  '/habits',
  '/tools',
  '/library',
  '/about'
];

const topics = ['mindfulness', 'productivity', 'fitness', 'wealth'];

function generateSitemap() {
  const currentDate = new Date().toISOString();
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Add static routes
  staticRoutes.forEach(route => {
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}${route}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n`;
    xml += `  </url>\n`;
  });

  // Add dynamic topic routes and article routes
  topics.forEach(topic => {
    // Topic page
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}/topics/${topic}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.9</priority>\n`;
    xml += `  </url>\n`;

    // Read articles for this topic
    const topicFilePath = path.join(DATA_DIR, `${topic}.json`);
    if (fs.existsSync(topicFilePath)) {
      try {
        const rawData = fs.readFileSync(topicFilePath, 'utf8');
        const articles = JSON.parse(rawData);
        
        articles.forEach(article => {
          if (article.id) {
            xml += `  <url>\n`;
            xml += `    <loc>${DOMAIN}/topics/${topic}/${article.id}</loc>\n`;
            xml += `    <lastmod>${currentDate}</lastmod>\n`;
            xml += `    <changefreq>monthly</changefreq>\n`;
            xml += `    <priority>0.7</priority>\n`;
            xml += `  </url>\n`;
          }
        });
      } catch (err) {
        console.error(`Error reading or parsing ${topic}.json:`, err);
      }
    }
  });

  xml += `</urlset>\n`;

  fs.writeFileSync(SITEMAP_FILE, xml, 'utf8');
  console.log(`Successfully generated sitemap.xml at ${SITEMAP_FILE}`);
}

generateSitemap();
