import pptxgen from "pptxgenjs";

let pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';

pres.defineSlideMaster({
  title: 'MASTER_SLIDE',
  background: { color: '0f172a' },
  objects: [
    { text: { text: 'EvolvedSelf Pitch Deck', options: { x: 0.5, y: 5.2, w: 9, h: 0.3, color: '94a3b8', fontSize: 10 } } }
  ]
});

// Title Slide
let slide1 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide1.addText('EvolvedSelf', { x: 0, y: 2.0, w: '100%', align: 'center', fontSize: 48, color: '38bdf8', bold: true });
slide1.addText('The Operating System for Human Potential', { x: 0, y: 3.0, w: '100%', align: 'center', fontSize: 24, color: 'f8fafc' });
slide1.addText('"We turned the $40 Billion self-improvement industry into a 2-minute daily habit."', { x: 0, y: 3.5, w: '100%', align: 'center', fontSize: 16, color: '94a3b8', italic: true });

// Slide 2
let slide2 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide2.addText('The "Information Overload" Epidemic', { x: 0.5, y: 0.5, w: 9, fontSize: 32, color: 'f8fafc', bold: true });
slide2.addText([
  { text: 'Time Poverty:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Professionals want to improve, but nobody has time for 4-hour podcasts or 300-page self-help books.\n\n', options: { color: '94a3b8' } },
  { text: 'Low Retention:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Most self-help apps provide temporary motivation but fail to build lasting daily habits.\n\n', options: { color: '94a3b8' } },
  { text: 'Spam:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Existing newsletters are cluttered with ads and generic content that goes straight to the Promotions folder.', options: { color: '94a3b8' } }
], { x: 0.5, y: 1.5, w: 9, fontSize: 18 });

// Slide 3
let slide3 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide3.addText('Frictionless Growth', { x: 0.5, y: 0.5, w: 9, fontSize: 32, color: 'f8fafc', bold: true });
slide3.addText([
  { text: '1. The 3-2-1 Engine\n', options: { bold: true, color: '38bdf8' } },
  { text: 'A highly curated, automated daily email that delivers 3 Quick Wins, 1 Modern Quote, and 1 piece of Ancient Wisdom in exactly 60 seconds of reading.\n\n', options: { color: '94a3b8' } },
  { text: '2. Two-Minute Deep Dives\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Users click from the email directly into a beautifully designed web app to read a bite-sized, tactical article.\n\n', options: { color: '94a3b8' } },
  { text: '3. Immediate Action\n', options: { bold: true, color: '38bdf8' } },
  { text: 'The app bridges the gap between learning and doing.', options: { color: '94a3b8' } }
], { x: 0.5, y: 1.5, w: 9, fontSize: 18 });

// Slide 4
let slide4 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide4.addText('A Turnkey, Premium Product', { x: 0.5, y: 0.5, w: 9, fontSize: 32, color: 'f8fafc', bold: true });
slide4.addText([
  { text: 'The Library:\n', options: { bold: true, color: '38bdf8' } },
  { text: '120+ highly curated Deep Dives across Mindfulness, Wealth, Fitness, and Productivity.\n\n', options: { color: '94a3b8' } },
  { text: 'The Gatekeeper:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Built-in Google OAuth to instantly capture user emails and gate premium content.\n\n', options: { color: '94a3b8' } },
  { text: 'The Aesthetic:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Bespoke, modern UI designed for extreme retention. Zero layout shift, blazing-fast load times, and psychological skeleton loaders.', options: { color: '94a3b8' } }
], { x: 0.5, y: 1.5, w: 9, fontSize: 18 });

// Slide 5
let slide5 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide5.addText('Enterprise Architecture. Zero Maintenance.', { x: 0.5, y: 0.5, w: 9, fontSize: 32, color: 'f8fafc', bold: true });
slide5.addText([
  { text: 'Serverless Automation:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'The entire backend runs on a zero-maintenance Cron Job. No servers to patch, no scaling limits. It sends 1 or 1,000,000 emails with the exact same codebase.\n\n', options: { color: '94a3b8' } },
  { text: 'Infinite Scale:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Built on React + Vite. The app loads in milliseconds at the Edge.\n\n', options: { color: '94a3b8' } },
  { text: 'Cross-Platform Ready:\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Architected perfectly to be wrapped in Capacitor. The buyer can instantly deploy to the iOS and Google Play stores without rewriting code.', options: { color: '94a3b8' } }
], { x: 0.5, y: 1.5, w: 9, fontSize: 18 });

// Slide 6
let slide6 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide6.addText('Clear Paths to Cash Flow', { x: 0.5, y: 0.5, w: 9, fontSize: 32, color: 'f8fafc', bold: true });
slide6.addText([
  { text: 'Path 1: The Freemium Subscription\n', options: { bold: true, color: '38bdf8' } },
  { text: 'The daily email is free. Unlocking the 120+ Deep Dives in the web app costs $5/month or $49/year.\n\n', options: { color: '94a3b8' } },
  { text: 'Path 2: Newsletter Sponsorships\n', options: { bold: true, color: '38bdf8' } },
  { text: 'With the 3-2-1 format generating massive open rates, native sponsorships can be sold for the daily email blast.\n\n', options: { color: '94a3b8' } },
  { text: 'Path 3: B2B Enterprise\n', options: { bold: true, color: '38bdf8' } },
  { text: 'Sell "Team Packages" to HR departments looking for employee wellness solutions.', options: { color: '94a3b8' } }
], { x: 0.5, y: 1.5, w: 9, fontSize: 18 });

// Slide 7
let slide7 = pres.addSlide({ masterName: 'MASTER_SLIDE' });
slide7.addText('Own the Morning.', { x: 0, y: 1.5, w: '100%', align: 'center', fontSize: 36, color: '38bdf8', bold: true });
slide7.addText('You are acquiring a beautifully architected, fully functioning engine.\nIt requires zero technical overhead to maintain.\nYou just turn on the marketing, scale the user base, and watch the automated engine generate recurring revenue.', { x: 0, y: 2.5, w: '100%', align: 'center', fontSize: 18, color: 'f8fafc' });

pres.writeFile({ fileName: 'EvolvedSelf_PitchDeck.pptx' }).then(fileName => {
  console.log(`Successfully created file: ${fileName}`);
});
