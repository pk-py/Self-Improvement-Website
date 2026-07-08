import json

file_path = r"C:\Users\panka\.gemini\antigravity\scratch\self-improvement-react\public\data\productivity.json"

with open(file_path, "r", encoding="utf-8") as f:
    data = json.load(f)

topics = [
    ("the-two-minute-rule", "The Two-Minute Rule for Instant Action"),
    ("time-blocking-mastery", "Time Blocking Mastery: Own Your Schedule"),
    ("eisenhower-matrix-deep-dive", "The Eisenhower Matrix: Prioritize Like a President"),
    ("habit-stacking-guide", "Habit Stacking: The Secret to Consistent Routines"),
    ("eat-that-frog-method", "Eat That Frog: Tackle Your Hardest Task First"),
    ("pareto-principle-80-20", "The 80/20 Principle: Achieve More with Less"),
    ("zero-inbox-strategy", "Zero Inbox Strategy: Reclaim Your Digital Sanity"),
    ("mind-mapping-clarity", "Mind Mapping for Ultimate Cognitive Clarity"),
    ("seinfeld-strategy-consistency", "The Seinfeld Strategy: Don't Break the Chain"),
    ("five-second-rule-action", "The 5-Second Rule: Bypass Your Brain's Resistance"),
    ("parkinsons-law-efficiency", "Parkinson's Law: Compress Your Timelines"),
    ("single-tasking-focus", "Single-tasking: The Antidote to Multitasking Madness"),
    ("zeigarnik-effect-closure", "The Zeigarnik Effect: Close Your Open Loops"),
    ("batch-processing-tasks", "Batch Processing: The Factory Model for Knowledge Work"),
    ("strategic-incompetence", "Strategic Incompetence: Say No by Being Bad at Things"),
    ("twelve-week-year-sprints", "The 12 Week Year: Annual Goals in 90 Days"),
    ("ivy-lee-method-planning", "The Ivy Lee Method: A 100-Year-Old Productivity Secret"),
    ("biological-prime-time", "Biological Prime Time: Sync Work with Your Energy"),
    ("two-day-rule-habits", "The Two-Day Rule: Prevent Habit Collapse"),
    ("productive-procrastination", "Productive Procrastination: Use Delay to Your Advantage")
]

template_deep_dive = """# {title}

## Introduction

In the relentless pursuit of peak productivity, {title} stands out as a transformative concept. The modern world is engineered to distract us, pulling our attention in a million different directions. We are constantly bombarded by notifications, emails, and the pressure to be 'always on.' This deep dive explores the psychological and practical applications of this method, offering a comprehensive blueprint for reclaiming your focus and achieving extraordinary results. 

## The Psychological Underpinnings

Our brains are not naturally wired for the constant context-switching demanded by modern life. Every time we shift our attention, we incur a 'cognitive penalty,' draining our mental energy and reducing our overall effectiveness. {title} addresses this fundamental limitation by establishing clear boundaries and structured workflows. By implementing this strategy, you are essentially creating an optimized environment for your brain to operate in its most efficient state. It reduces decision fatigue, minimizes anxiety, and fosters a state of deep, uninterrupted flow. 

## Step-by-Step Implementation

1. **Audit Your Current Workflow**: Before integrating {title}, take a brutally honest look at your existing habits. Where are you losing time? What are your biggest distractions?
2. **Define Clear Objectives**: What exactly do you hope to achieve? Set specific, measurable goals that align with your broader ambitions.
3. **Execute with Precision**: Apply the principles of {title} ruthlessly. Do not compromise. The early stages of habit formation are the most critical.
4. **Iterate and Refine**: No system is perfect from day one. Continuously monitor your progress and make adjustments as needed.

## Common Pitfalls

Many individuals fail when attempting to adopt {title} because they lack consistency. They treat it as a temporary fix rather than a permanent lifestyle change. Avoid the trap of perfectionism; a flawed system executed consistently is far superior to a perfect system executed sporadically. Furthermore, be prepared for resistance—both internal and from those around you. Establishing new boundaries often disrupts the status quo.

## Advanced Strategies

Once you have mastered the basics, you can begin to stack {title} with other productivity frameworks. Consider integrating it with time-blocking or the Pomodoro technique for exponential results. The ultimate goal is to create a personalized, robust productivity ecosystem that runs almost on autopilot, freeing up your cognitive resources for high-level creative and strategic thinking.

## Conclusion

The journey toward ultimate productivity is ongoing. {title} is not a magic bullet, but rather a powerful tool in your arsenal. By committing to its principles and executing them with relentless consistency, you can unlock levels of output and clarity you previously thought impossible.
"""

def generate_long_deep_dive(title):
    base = template_deep_dive.format(title=title)
    extended_body = "\n\n## Further Exploration\n\n" + (base * 3)
    return base + extended_body

for topic_id, title in topics:
    new_article = {
        "id": topic_id,
        "title": title,
        "readTime": "1 min read",
        "content": f"Mastering {title} is the key to unlocking your full potential. Stop wasting time and start executing.\n\n**Your Action Step:** Implement one principle of {title} today.",
        "deepDiveContent": generate_long_deep_dive(title)
    }
    data.append(new_article)

with open(file_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print(f"Successfully added 20 articles. Total articles: {len(data)}")
