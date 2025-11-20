'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Youtube, Sparkles, Wand2, Info } from 'lucide-react';
import { generateSummaryAndNarration } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { VideoPreview } from '@/components/video/video-preview';
import { RecentVideos } from '@/components/video/recent-videos';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Result = {
  summary: string;
  audio: string;
  status?: string;
};

export default function SummarizerWorkspace() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [videoUrl, setVideoUrl] = useState('');
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const response = await generateSummaryAndNarration(videoUrl);
      if (response.error) {
        throw new Error(response.error);
      }
      setResult(response as Result);
      if (response.status) {
        toast({
            title: 'Heads up!',
            description: response.status,
        })
      }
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
                    Enter a YouTube URL to generate an AI-powered video summary.
                </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                        <Label htmlFor="youtube-url" className="flex items-center gap-2">
                            <Youtube className="w-4 h-4" /> YouTube URL
                        </Label>
                        <Input 
                            id="youtube-url" 
                            placeholder="https://www.youtube.com/watch?v=..."
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                            required
                        />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isLoading || !videoUrl}>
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
