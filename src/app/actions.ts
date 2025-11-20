'use server';

import { summarizeVideoWithAI } from '@/ai/flows/summarize-video-with-ai';
import { generateAINarration } from '@/ai/flows/generate-ai-narration';
import { YoutubeTranscript } from 'youtube-transcript';

function getYouTubeVideoId(url: string): string | null {
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'youtu.be') {
            return urlObj.pathname.slice(1);
        }
        if (urlObj.hostname.includes('youtube.com')) {
            const videoId = urlObj.searchParams.get('v');
            if (videoId) {
                return videoId;
            }
        }
    } catch (error) {
        console.error('Invalid URL:', error);
    }
    return null;
}

export async function generateSummaryAndNarration(videoUrl: string) {
  if (!videoUrl) {
    return { error: 'YouTube URL is required.' };
  }

  const videoId = getYouTubeVideoId(videoUrl);

  if (!videoId) {
    return { error: 'Invalid YouTube URL provided.' };
  }
  
  try {
    // Step 1: Get the transcript from the YouTube video
    console.log(`Fetching transcript for video ID: ${videoId}...`);
    const transcriptParts = await YoutubeTranscript.fetchTranscript(videoId);
    const transcript = transcriptParts.map(part => part.text).join(' ');
    console.log('Transcript fetched.');

    if (!transcript || transcript.length === 0) {
      return { error: 'Could not retrieve transcript for this video. It might have transcripts disabled or is in an unsupported format.' };
    }

    // Step 2: Generate the summary from the transcript
    console.log('Generating summary...');
    const summaryResult = await summarizeVideoWithAI({ videoTranscript: transcript });
    const summary = summaryResult.summary;
    console.log('Summary generated.');

    if (!summary) {
        throw new Error('The AI failed to generate a summary.');
    }

    // Step 3: Generate narration from the summary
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
    if (error instanceof Error && error.message.includes('transcript')) {
        return { error: 'Could not retrieve transcript for this video. It might have transcripts disabled or is in an unsupported format.' };
    }
    const message = error instanceof Error ? error.message : 'An unknown error occurred during generation.';
    return { error: `An error occurred: ${message}` };
  }
}
