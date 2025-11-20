'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Play, Pause, Download, Share2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VideoPreviewProps {
  summary: string;
  audio: string;
}

export function VideoPreview({ summary, audio }: VideoPreviewProps) {
  const sentences = summary.split('. ').filter(s => s.length > 0);
  const totalDuration = 60; // 60 seconds
  const sentenceDuration = totalDuration / sentences.length;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
      intervalRef.current = setInterval(() => {
        setProgress(prev => {
          const nextProgress = prev + (100 / totalDuration) * 0.1;
          return nextProgress > 100 ? 100 : nextProgress;
        });

        setCurrentSentenceIndex(prevIndex => {
            const timePerSentence = totalDuration / sentences.length;
            const currentTime = (progress / 100) * totalDuration;
            const newIndex = Math.floor(currentTime / timePerSentence);
            return newIndex >= sentences.length ? sentences.length - 1 : newIndex;
        });

      }, 100);
    } else {
      audioRef.current?.pause();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, progress, sentences.length, totalDuration]);
  
  useEffect(() => {
    const audioElement = audioRef.current;
    const handleAudioEnd = () => {
        setIsPlaying(false);
        setProgress(100);
        setCurrentSentenceIndex(sentences.length - 1);
    }
    audioElement?.addEventListener('ended', handleAudioEnd);
    return () => {
        audioElement?.removeEventListener('ended', handleAudioEnd);
    }
  }, [sentences.length]);


  const togglePlayPause = () => {
    if(progress >= 100) {
        setProgress(0);
        setCurrentSentenceIndex(0);
        if(audioRef.current) audioRef.current.currentTime = 0;
    }
    setIsPlaying(!isPlaying);
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    toast({ title: 'Summary copied to clipboard!' });
  };

  return (
    <Card>
      <CardContent className="p-4 md:p-6 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col">
            <div className="w-full aspect-video bg-black rounded-lg flex items-center justify-center p-8 relative overflow-hidden">
                <p 
                key={currentSentenceIndex}
                className="text-white text-xl md:text-2xl lg:text-3xl font-bold text-center animate-in fade-in-50 duration-500"
                >
                {sentences[currentSentenceIndex] || ''}
                </p>
                <div className="absolute bottom-0 left-0 right-0 p-2">
                    <Progress value={progress} className="w-full h-2 bg-white/20 [&>div]:bg-primary" />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-2">
              <Button onClick={togglePlayPause} size="icon" className="h-12 w-12 shrink-0">
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </Button>
              <div className="w-full">
                <p className="text-sm font-medium">AI-Generated Narration</p>
                <p className="text-xs text-muted-foreground">Click to play/pause</p>
              </div>
              <audio ref={audioRef} src={audio} className="hidden" />
            </div>
        </div>
        <div className="flex flex-col space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Generated Summary</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {summary}
            </p>
          </div>
          <div className="flex items-center space-x-2 pt-4">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>
            <Button variant="outline" size="sm" disabled>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button size="sm" disabled>
              <Download className="mr-2 h-4 w-4" />
              Download MP4
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
