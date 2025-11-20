'use server';
/**
 * @fileOverview A flow that summarizes a YouTube video using AI.
 *
 * - summarizeVideoWithAI - A function that summarizes a YouTube video.
 * - SummarizeVideoWithAIInput - The input type for the summarizeVideoWithAI function.
 * - SummarizeVideoWithAIOutput - The return type for the summarizeVideoWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeVideoWithAIInputSchema = z.object({
  videoTranscript: z.string().describe('The transcript of the YouTube video.'),
});
export type SummarizeVideoWithAIInput = z.infer<typeof SummarizeVideoWithAIInputSchema>;

const SummarizeVideoWithAIOutputSchema = z.object({
  summary: z.string().describe('The concise summary of the YouTube video.'),
  progress: z.string().describe('Progress of the summarization task.'),
});
export type SummarizeVideoWithAIOutput = z.infer<typeof SummarizeVideoWithAIOutputSchema>;

export async function summarizeVideoWithAI(input: SummarizeVideoWithAIInput): Promise<SummarizeVideoWithAIOutput> {
  return summarizeVideoWithAIFlow(input);
}

const summarizeVideoPrompt = ai.definePrompt({
  name: 'summarizeVideoPrompt',
  input: {schema: SummarizeVideoWithAIInputSchema},
  output: {schema: SummarizeVideoWithAIOutputSchema},
  prompt: `You are an AI expert in creating concise summaries of YouTube videos.

  Please generate a summary of the following video transcript:

  Transcript: {{{videoTranscript}}}
  `,
});

const summarizeVideoWithAIFlow = ai.defineFlow(
  {
    name: 'summarizeVideoWithAIFlow',
    inputSchema: SummarizeVideoWithAIInputSchema,
    outputSchema: SummarizeVideoWithAIOutputSchema,
  },
  async input => {
    const {output} = await summarizeVideoPrompt({
      ...input,
    });
    return {
      ...output!,
      progress: 'Generated a draft summary of the YouTube video.',
    };
  }
);
