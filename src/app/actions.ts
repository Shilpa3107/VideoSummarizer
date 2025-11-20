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

async function getYouTubeVideoDetails(videoId: string) {
    // This is a simplified and unauthenticated way to get video details.
    // In a real-world app, you'd use the YouTube Data API with an API key.
    const response = await fetch(`https://www.youtube.com/oembed?url=http://www.youtube.com/watch?v=${videoId}&format=json`);
    if (!response.ok) {
        throw new Error('Failed to fetch video details.');
    }
    const data = await response.json();
    return {
        title: data.title,
        description: data.author_name, // oEmbed description is limited, using author as a placeholder for more context
    };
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
    let transcript = '';
    let transcriptError = false;
    try {
        console.log(`Fetching transcript for video ID: ${videoId}...`);
        const transcriptParts = await YoutubeTranscript.fetchTranscript(videoId);
        transcript = transcriptParts.map(part => part.text).join(' ');
        console.log('Transcript fetched.');
    } catch (e) {
        console.warn('Could not retrieve transcript. Proceeding with metadata summary.');
        transcriptError = true;
    }

    const { title, description } = await getYouTubeVideoDetails(videoId);

    if (!transcript && transcriptError) {
      console.log('Generating summary from metadata...');
    } else {
      console.log('Generating summary from transcript...');
    }

    const summaryResult = await summarizeVideoWithAI({ 
        videoTranscript: transcript,
        videoTitle: title,
        videoDescription: description,
    });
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
    
    const status = transcriptError ? `We couldn't get the transcript, but we summarized the video based on its title and description.` : 'Summary and narration generated successfully.';

    return { summary, audio, status };
  } catch (error) {
    console.error('Error in generation process:', error);
    const message = error instanceof Error ? error.message : 'An unknown error occurred during generation.';
    return { error: `An error occurred: ${message}` };
  }
}
