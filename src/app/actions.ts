'use server';

import { summarizeVideoWithAI } from '@/ai/flows/summarize-video-with-ai';
import { generateAINarration } from '@/ai/flows/generate-ai-narration';

export async function generateSummaryAndNarration(transcript: string) {
  if (!transcript) {
    return { error: 'Transcript is empty. Please provide a transcript to generate a summary.' };
  }
  
  try {
    // Step 1: Generate the summary from the transcript
    console.log('Generating summary...');
    const summaryResult = await summarizeVideoWithAI({ videoTranscript: transcript });
    const summary = summaryResult.summary;
    console.log('Summary generated.');

    if (!summary) {
        throw new Error('The AI failed to generate a summary.');
    }

    // Step 2: Generate narration from the summary
    console.log('Generating narration...');
    const narrationResult = await generateAINarration(summary);
    const audio = narrationResult.media;
    console.log('Narration generated.');

    if (!audio) {
        throw new Error('The AI failed to generate narration audio.');
    }

    return { summary, audio };
  } catch (error) {
    console.error('Error in generation process:', error);
    const message = error instanceof Error ? error.message : 'An unknown error occurred during generation.';
    return { error: message };
  }
}
