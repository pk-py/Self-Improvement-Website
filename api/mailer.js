import { Resend } from 'resend';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import quotes from '../src/data/quotes.js';
import topics from '../src/data/articles.js';
import { quickWins, ancientWisdom } from '../src/data/emailContent.js';

// Initialize Firebase Admin (Backend SDK)
if (!getApps().length && process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    initializeApp({
      credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))
    });
  } catch (e) {
    console.error("Firebase Admin initialization error", e);
  }
}

let db;
if (getApps().length) {
  db = getFirestore();
}

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export default async function handler(req, res) {
  // 1. Authenticate the Cron request
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    // Local testing or bypassing if CRON_SECRET is not set
    if (process.env.NODE_ENV === 'production' && process.env.CRON_SECRET) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  if (!db || !resend) {
     console.log("Skipping mailer: Missing DB or Resend keys.");
     return res.status(200).json({ message: "Mailer API skipped. Missing API keys." });
  }

  try {
    // 2. Query Firebase for all users who want 'daily' emails
    const snapshot = await db.collection('users').where('mailerPreference', '==', 'daily').get();
    const emails = snapshot.docs.map(doc => doc.data().email);

    console.log(`Found ${emails.length} daily subscribers.`);
    if (emails.length === 0) return res.status(200).json({ message: 'No daily subscribers' });

    // 3. Select Content for the 3-2-1 Format
    // 3 Quick Wins
    const shuffledWins = [...quickWins].sort(() => 0.5 - Math.random());
    const selectedWins = shuffledWins.slice(0, 3);
    
    // 1 Modern Quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    // 1 Ancient Wisdom
    const randomWisdom = ancientWisdom[Math.floor(Math.random() * ancientWisdom.length)];

    // 1 Topic Teaser
    const topicKeys = Object.keys(topics);
    const randomTopicKey = topicKeys[Math.floor(Math.random() * topicKeys.length)];
    const randomTopic = topics[randomTopicKey];

    // 4. Send the email via Resend
    const response = await resend.emails.send({
      from: 'EvolvedSelf <daily@evolvedself.app>',
      to: emails, 
      subject: '⏱️ 3 Quick Wins, 1 Quote, 1 Deep Question',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; line-height: 1.6; padding: 20px;">
          <p style="font-size: 1.1rem; color: #334155;">Good morning! Here is your daily 1% improvement:</p>
          
          <h3 style="color: #0f172a; margin-top: 32px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">🌱 3 Quick Wins</h3>
          <ul style="padding-left: 20px; color: #334155;">
            <li style="margin-bottom: 12px;"><strong>${selectedWins[0].title}:</strong> ${selectedWins[0].description}</li>
            <li style="margin-bottom: 12px;"><strong>${selectedWins[1].title}:</strong> ${selectedWins[1].description}</li>
            <li style="margin-bottom: 12px;"><strong>${selectedWins[2].title}:</strong> ${selectedWins[2].description}</li>
          </ul>
          
          <h3 style="color: #0f172a; margin-top: 32px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">💡 From the Greats</h3>
          <blockquote style="border-left: 4px solid #38bdf8; padding-left: 16px; margin: 16px 0; font-size: 1.1rem; font-style: italic; color: #334155;">
            "${randomQuote.text}"<br/><br/>
            <strong style="font-style: normal; font-size: 0.9rem;">— ${randomQuote.author}</strong>
          </blockquote>

          <h3 style="color: #0f172a; margin-top: 32px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">🏛️ Ancient Wisdom</h3>
          <blockquote style="border-left: 4px solid #f59e0b; padding-left: 16px; margin: 16px 0; font-size: 1.1rem; font-style: italic; color: #334155;">
            "${randomWisdom.text}"<br/><br/>
            <strong style="font-style: normal; font-size: 0.9rem;">— ${randomWisdom.author}</strong>
          </blockquote>

          <div style="background: #f8fafc; padding: 24px; border-radius: 12px; margin-top: 40px; border: 1px solid #e2e8f0;">
            <h3 style="color: #0f172a; margin-top: 0;">🧠 Today's Deep Dive: ${randomTopic.title}</h3>
            <p style="color: #475569;">${randomTopic.description}</p>
            <a href="https://evolvedself.app/topics/${randomTopicKey}" style="display: inline-block; margin-top: 12px; background: #0f172a; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: 500;">Unlock the 2-Minute Breakdown &rarr;</a>
          </div>
          
          <p style="margin-top: 40px; color: #475569;">Stay sharp,<br/><strong>The EvolvedSelf Team</strong></p>
          
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 32px 0;" />
          <p style="font-size: 0.75rem; color: #94a3b8; text-align: center;">
            You are receiving this because you subscribed to daily emails. <br/>
            <a href="https://evolvedself.app/account" style="color: #94a3b8; text-decoration: underline;">Update preferences or unsubscribe</a>.
          </p>
        </div>
      `
    });

    console.log("Resend API Response:", response);
    res.status(200).json({ success: true, emailsSent: emails.length, resendResponse: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}
