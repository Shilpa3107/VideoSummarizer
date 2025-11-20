'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Youtube, Sparkles, Wand2 } from 'lucide-react';
import { generateSummaryAndNarration } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { VideoPreview } from '@/components/video/video-preview';
import { RecentVideos } from '@/components/video/recent-videos';
import { Separator } from '@/components/ui/separator';

const defaultTranscript = `In this video, we explore the vast expanse of the cosmos, delving into the mysteries of black holes, the birth of stars, and the possibility of extraterrestrial life. We begin our journey at the edge of the Milky Way, where stellar nurseries are actively forging new suns and planetary systems. Viewers will learn about the lifecycle of a star, from its formation in a gaseous nebula to its eventual collapse into a white dwarf, neutron star, or even a black hole. We then venture closer to one of the universe's most enigmatic phenomena: a supermassive black hole. We discuss the physics of how black holes bend spacetime and how anything that crosses the event horizon is lost forever. The video also touches upon the search for exoplanets, planets orbiting other stars, and the methods astronomers use to detect them, such as the transit method. We'll highlight the Kepler Space Telescope's discoveries and the potential for some of these distant worlds to harbor life. Finally, we contemplate the Fermi Paradox: if the universe is teeming with life, why haven't we found any evidence of it yet? The video concludes with a sense of wonder about our place in the universe and the endless discoveries that await.`;

type Result = {
  summary: string;
  audio: string;
};

export default function SummarizerWorkspace() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [transcript, setTranscript] = useState(defaultTranscript);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const response = await generateSummaryAndNarration(transcript);
      if (response.error) {
        throw new Error(response.error);
      }
      setResult(response as Result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Wand2 className="w-6 h-6 text-primary" />
                    Create New Summary
                </CardTitle>
                <CardDescription>
                    Enter a YouTube URL and provide the transcript to generate an AI-powered video summary.
                </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                        <Label htmlFor="youtube-url" className="flex items-center gap-2">
                            <Youtube className="w-4 h-4" /> YouTube URL
                        </Label>
                        <Input id="youtube-url" placeholder="https://www.youtube.com/watch?v=..." />
                        </div>
                        <div className="space-y-2">
                        <Label htmlFor="transcript">Video Transcript</Label>
                        <Textarea
                            id="transcript"
                            placeholder="Paste the video transcript here..."
                            className="min-h-[150px] lg:min-h-[200px]"
                            value={transcript}
                            onChange={(e) => setTranscript(e.target.value)}
                            required
                        />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isLoading}>
                        {isLoading ? (
                            <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                            </>
                        ) : (
                            <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate Summary &amp; Video
                            </>
                        )}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            {result && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold tracking-tight mb-4 font-headline">Generated Output</h2>
                    <VideoPreview summary={result.summary} audio={result.audio} />
                </div>
            )}
        </div>

        <div className="lg:col-span-1">
            <RecentVideos />
        </div>
    </div>
  );
}
