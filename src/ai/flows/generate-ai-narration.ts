// src/ai/flows/generate-ai-narration.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating AI-powered narration for a video summary.
 *
 * - generateAINarration - A function that generates AI narration for a given text.
 * - GenerateAINarrationInput - The input type for the generateAINarration function.
 * - GenerateAINarrationOutput - The return type for the generateAINarration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateAINarrationInputSchema = z.string().describe('The text to be converted into AI-generated narration.');
export type GenerateAINarrationInput = z.infer<typeof GenerateAINarrationInputSchema>;

const GenerateAINarrationOutputSchema = z.object({
  media: z.string().describe('The AI-generated narration in base64 encoded WAV format.'),
});
export type GenerateAINarrationOutput = z.infer<typeof GenerateAINarrationOutputSchema>;

export async function generateAINarration(input: GenerateAINarrationInput): Promise<GenerateAINarrationOutput> {
  return generateAINarrationFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateAINarrationFlow = ai.defineFlow(
  {
    name: 'generateAINarrationFlow',
    inputSchema: GenerateAINarrationInputSchema,
    outputSchema: GenerateAINarrationOutputSchema,
  },
  async (query) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: query,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);
