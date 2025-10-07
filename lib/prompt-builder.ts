/**
 * Book Recap & Review Prompt Builder
 * Crafts structured prompts for Gamma API to create book club recaps or personal reviews
 */

export interface BookClubInput {
  mode?: 'bookclub' | 'personal';
  bookTitle: string;
  author?: string;
  discussionNotes: string;
  clubName?: string;
  meetingDate?: string;
  vibe?: string; // e.g., "cozy", "academic", "fun", "thoughtful"
  readingProgress?: number; // 0-100 percentage
}

/**
 * Build a structured prompt for Gamma to generate a book club recap or personal review
 */
export function buildBookClubPrompt(input: BookClubInput): string {
  const mode = input.mode || 'bookclub';

  if (mode === 'personal') {
    return buildPersonalReviewPrompt(input);
  }

  const {
    bookTitle,
    author,
    discussionNotes,
    clubName = 'Book Club',
    meetingDate,
    vibe = 'cozy and bookish',
  } = input;

  const header = `# ${clubName} Discussion: ${bookTitle}${author ? ` by ${author}` : ''}
${meetingDate ? `Meeting Date: ${meetingDate}\n` : ''}
---`;

  const sections = [
    header,
    '',
    '## 📖 Overview',
    `Our ${clubName} gathered to discuss ${bookTitle}${author ? ` by ${author}` : ''}. Here's a recap of our thoughtful and engaging conversation.`,
    '',
    '---',
    '',
    '## 🎯 Key Themes We Explored',
    extractKeyThemes(discussionNotes, mode),
    '',
    '---',
    '',
    '## 💬 Favorite Quotes & Moments',
    extractQuotes(discussionNotes),
    '',
    '---',
    '',
    '## 🔥 Our Hot Takes',
    extractHotTakes(discussionNotes, mode),
    '',
    '---',
    '',
    '## 💭 Discussion Highlights',
    formatDiscussionHighlights(discussionNotes, mode),
    '',
    '---',
    '',
    '## 📚 Final Thoughts',
    generateFinalThoughts(bookTitle, mode),
  ];

  return sections.join('\n');
}

/**
 * Build a structured prompt for personal book review
 */
function buildPersonalReviewPrompt(input: BookClubInput): string {
  const {
    bookTitle,
    author,
    discussionNotes,
    meetingDate,
    vibe = 'cozy and bookish',
    readingProgress = 0,
  } = input;

  const progressStatus = readingProgress === 100 ? 'Finished Reading' : `Currently Reading (${readingProgress}% complete)`;
  const header = `# My Review: ${bookTitle}${author ? ` by ${author}` : ''}
${meetingDate ? `${progressStatus}: ${meetingDate}\n` : `${progressStatus}\n`}
---`;

  const sections = [
    header,
    '',
    '## 📖 First Impressions',
    `I recently finished ${bookTitle}${author ? ` by ${author}` : ''}, and here are my honest thoughts and reflections on this reading journey.`,
    '',
    '---',
    '',
    '## 🎯 Themes That Resonated With Me',
    extractKeyThemes(discussionNotes, 'personal'),
    '',
    '---',
    '',
    '## 💬 Quotes I Loved',
    extractQuotes(discussionNotes),
    '',
    '---',
    '',
    '## 🔥 My Honest Opinion',
    extractHotTakes(discussionNotes, 'personal'),
    '',
    '---',
    '',
    '## 💭 My Reading Experience',
    formatDiscussionHighlights(discussionNotes, 'personal'),
    '',
    '---',
    '',
    '## ⭐ Final Rating & Recommendation',
    generateFinalThoughts(bookTitle, 'personal'),
  ];

  return sections.join('\n');
}

/**
 * Extract key themes from discussion notes
 */
function extractKeyThemes(notes: string, mode: string = 'bookclub'): string {
  // Look for theme-related keywords or just format the notes
  const lines = notes.split('\n').filter(line => line.trim());

  if (lines.length === 0) {
    const defaultText = mode === 'personal'
      ? '- Themes that stood out to me\n- Character development and arcs\n- The writing style and narrative voice\n- What this book made me think about'
      : '- Main themes and ideas we discussed\n- Character development and motivations\n- Plot structure and pacing\n- Writing style and literary techniques';
    return defaultText;
  }

  // Try to identify theme-related content
  const themeKeywords = ['theme', 'about', 'explores', 'deals with', 'focuses on'];
  const themeLines = lines.filter(line =>
    themeKeywords.some(keyword => line.toLowerCase().includes(keyword))
  );

  if (themeLines.length > 0) {
    return themeLines.map(line => `- ${line.replace(/^[-*•]\s*/, '')}`).join('\n');
  }

  // Return first few substantive points
  return lines.slice(0, 4).map(line => `- ${line.replace(/^[-*•]\s*/, '')}`).join('\n');
}

/**
 * Extract quotes from discussion notes
 */
function extractQuotes(notes: string): string {
  // Look for text in quotes
  const quoteRegex = /[""]([^"""]+)[""]|"([^"]+)"/g;
  const matches = [...notes.matchAll(quoteRegex)];

  if (matches.length > 0) {
    return matches
      .map(match => `> "${match[1] || match[2]}"`)
      .slice(0, 3)
      .join('\n\n');
  }

  return '> "Memorable quotes and passages we loved discussing"\n\n> "Moments that resonated with the group"\n\n> "Lines that sparked debate"';
}

/**
 * Extract hot takes and strong opinions
 */
function extractHotTakes(notes: string, mode: string = 'bookclub'): string {
  const hotTakeKeywords = ['controversial', 'unpopular', 'disagree', 'opinion', 'think', 'believe', 'felt'];
  const lines = notes.split('\n').filter(line => line.trim());

  const hotTakes = lines.filter(line =>
    hotTakeKeywords.some(keyword => line.toLowerCase().includes(keyword))
  );

  if (hotTakes.length > 0) {
    return hotTakes.slice(0, 3).map(take => `🔥 ${take.replace(/^[-*•]\s*/, '')}`).join('\n\n');
  }

  const defaultText = mode === 'personal'
    ? '🔥 My most passionate thoughts about this book\n\n🔥 What worked and what didn\'t for me\n\n🔥 Unpopular opinions I might have'
    : '🔥 Our boldest opinions and most debated points\n\n🔥 Where we agreed (and disagreed!)\n\n🔥 Unexpected perspectives that emerged';
  return defaultText;
}

/**
 * Format general discussion highlights
 */
function formatDiscussionHighlights(notes: string, mode: string = 'bookclub'): string {
  const lines = notes.split('\n').filter(line => line.trim() && line.length > 10);

  if (lines.length === 0) {
    const defaultText = mode === 'personal'
      ? '- How the story made me feel\n- Favorite characters and moments\n- What surprised me\n- Personal takeaways from this book'
      : '- Engaging conversations about the characters and their choices\n- Thoughtful analysis of the plot and structure\n- Personal connections to the story\n- What we learned from this read';
    return defaultText;
  }

  // Take the meatiest lines
  return lines
    .filter(line => !line.match(/^(theme|quote|opinion)/i))
    .slice(0, 5)
    .map(line => `- ${line.replace(/^[-*•]\s*/, '')}`)
    .join('\n');
}

/**
 * Generate final thoughts section
 */
function generateFinalThoughts(bookTitle: string, mode: string = 'bookclub'): string {
  if (mode === 'personal') {
    return `${bookTitle} was a memorable read that I'll be thinking about for a while. Would I recommend it? It depends on what you're looking for, but it definitely left an impression on me.

Happy reading! 📚✨`;
  }

  return `Thank you for another wonderful discussion! ${bookTitle} gave us so much to talk about, and everyone brought unique perspectives to the table.

Looking forward to our next read together! 📚✨`;
}

/**
 * Get suggested theme based on vibe
 */
export function getThemeForVibe(vibe?: string): string {
  const vibeThemes: Record<string, string> = {
    'cozy': 'Oasis',
    'academic': 'Minimal',
    'fun': 'Vibrant',
    'thoughtful': 'Elegant',
    'modern': 'Urban',
    'classic': 'Serif',
  };

  return vibeThemes[vibe?.toLowerCase() || 'cozy'] || 'Oasis';
}

/**
 * Get image style description for Gamma API
 */
export function getImageStyleDescription(style?: string): string {
  const styleDescriptions: Record<string, string> = {
    'watercolor': 'watercolor illustrations, soft colors, artistic, bookish',
    'vintage': 'vintage book covers, retro aesthetic, classic literature style',
    'minimalist': 'minimalist line art, simple, clean, elegant',
    'photorealistic': 'photorealistic, detailed, professional photography',
    'bookshop': 'cozy bookshop aesthetic, warm lighting, coffee and books',
    'abstract': 'abstract art, colorful, artistic, modern',
    'ink': 'ink illustrations, hand-drawn, literary, sketch style',
    'none': '',
  };

  return styleDescriptions[style?.toLowerCase() || 'watercolor'] || styleDescriptions['watercolor'];
}

/**
 * Get image source for Gamma API based on style
 */
export function getImageSource(style?: string): string {
  if (style === 'none') return 'noImages';
  return 'aiGenerated';
}
