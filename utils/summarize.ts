import { SummaryLength, SummaryResult, KeywordData } from '../types';

/**
 * Stopwords list for English and Turkish.
 * Used to filter out common words that don't carry significant meaning for frequency analysis.
 */
const STOP_WORDS = new Set([
  // English
  "a", "an", "the", "and", "but", "or", "if", "because", "as", "what",
  "when", "where", "how", "who", "which", "this", "that", "these", "those",
  "is", "are", "was", "were", "be", "been", "being", "have", "has", "had",
  "do", "does", "did", "of", "to", "in", "for", "on", "with", "at", "by",
  "from", "up", "about", "into", "over", "after", "it", "its", "they", "them",
  
  // Turkish
  "ve", "veya", "ile", "ama", "fakat", "lakin", "çünkü", "için", "bir", 
  "bu", "şu", "o", "bunlar", "şunlar", "onlar", "da", "de", "mi", "mı", 
  "mu", "mü", "ne", "nasıl", "neden", "niçin", "kim", "hangi", "şey", 
  "daha", "en", "çok", "gibi", "kadar", "olan", "olarak", "ise", "ki"
]);

/**
 * Calculates the ratio of sentences to keep based on the selected level.
 */
const getRatio = (level: SummaryLength): number => {
  switch (level) {
    case 'short': return 0.15;
    case 'medium': return 0.25;
    case 'long': return 0.35;
    default: return 0.25;
  }
};

/**
 * Main summarization function using Frequency-Based Extractive Summarization.
 */
export function summarizeText(text: string, options: { summaryLevel: SummaryLength }): SummaryResult {
  const startTime = performance.now();
  
  // 1. Preprocessing: Trim
  const cleanText = text.trim();
  
  if (!cleanText) {
    return {
      summary: "",
      originalSentenceCount: 0,
      summarySentenceCount: 0,
      topKeywords: [],
      processingTimeMs: 0
    };
  }

  // 2. Split into sentences
  // Regex looks for sentence terminators (. ! ?) followed by whitespace or end of string.
  // We keep the logic simple for this demo.
  const sentencesRaw = cleanText.match(/[^.!?]+[.!?]+(\s|$)/g);
  
  // Fallback if regex fails (e.g. no punctuation), treat whole text as one line or split by newlines
  const sentences = sentencesRaw 
    ? sentencesRaw.map(s => s.trim()).filter(s => s.length > 0)
    : cleanText.split('\n').filter(s => s.trim().length > 0);

  // If text is very short, return as is
  if (sentences.length <= 1) {
    return {
      summary: cleanText,
      originalSentenceCount: sentences.length,
      summarySentenceCount: sentences.length,
      topKeywords: extractKeywords(cleanText).slice(0, 5),
      processingTimeMs: performance.now() - startTime
    };
  }

  // 3. Tokenize, Normalize, and Calculate Word Frequencies
  const wordFrequencies: Record<string, number> = {};
  
  // Helper to tokenize a sentence into meaningful words
  const getTokens = (sentence: string) => {
    return sentence
      .toLowerCase()
      .replace(/[^\w\s\u00C0-\u00FFğüşöçİĞÜŞÖÇ]/g, '') // Remove punctuation, keep extended latin chars
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOP_WORDS.has(w));
  };

  sentences.forEach(sentence => {
    const tokens = getTokens(sentence);
    tokens.forEach(word => {
      wordFrequencies[word] = (wordFrequencies[word] || 0) + 1;
    });
  });

  // 4. Calculate Sentence Scores
  const sentenceScores = sentences.map((sentence, index) => {
    const tokens = getTokens(sentence);
    let score = 0;
    
    // Sum of frequencies of words in the sentence
    tokens.forEach(word => {
      score += wordFrequencies[word] || 0;
    });

    // Normalization (optional): divide by sentence length to avoid favoring long sentences excessively
    // For this simple version, we stick to raw frequency sum but slightly penalized by length to keep focus
    const adjustedScore = tokens.length > 0 ? score / Math.pow(tokens.length, 0.5) : 0;

    return { index, sentence, score: adjustedScore };
  });

  // 5. Determine Number of Sentences
  const ratio = getRatio(options.summaryLevel);
  const countToKeep = Math.max(1, Math.round(sentences.length * ratio));

  // 6. Select Sentences
  // Sort by score descending
  const sortedSentences = [...sentenceScores].sort((a, b) => b.score - a.score);
  // Take top N
  const topSentences = sortedSentences.slice(0, countToKeep);
  
  // 7. Reorder Sentences (Preserve original flow)
  const resultSentences = topSentences
    .sort((a, b) => a.index - b.index)
    .map(item => item.sentence);

  // 8. Extract Top Keywords for Stats
  const sortedKeywords = Object.entries(wordFrequencies)
    .sort(([, a], [, b]) => b - a)
    .map(([word, count]) => ({ word, count } as KeywordData));

  const endTime = performance.now();

  return {
    summary: resultSentences.join(' '),
    originalSentenceCount: sentences.length,
    summarySentenceCount: resultSentences.length,
    topKeywords: sortedKeywords.slice(0, 5),
    processingTimeMs: endTime - startTime
  };
}

// Helper to extract keywords from a raw string (used for short text fallback)
function extractKeywords(text: string): KeywordData[] {
  const words = text.toLowerCase().split(/\s+/);
  const freqs: Record<string, number> = {};
  words.forEach(w => {
    const clean = w.replace(/[^\w]/g, '');
    if (clean.length > 2 && !STOP_WORDS.has(clean)) {
      freqs[clean] = (freqs[clean] || 0) + 1;
    }
  });
  return Object.entries(freqs)
    .sort(([, a], [, b]) => b - a)
    .map(([word, count]) => ({ word, count }));
}