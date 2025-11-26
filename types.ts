export type SummaryLength = 'short' | 'medium' | 'long';

export interface KeywordData {
  word: string;
  count: number;
}

export interface SummaryResult {
  summary: string;
  originalSentenceCount: number;
  summarySentenceCount: number;
  topKeywords: KeywordData[];
  processingTimeMs: number;
}

export interface SummarizeOptions {
  summaryLevel: SummaryLength;
}