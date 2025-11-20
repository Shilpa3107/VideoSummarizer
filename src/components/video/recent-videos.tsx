import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { recentVideos } from '@/lib/placeholder-data';
import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle } from 'lucide-react';

export function RecentVideos() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Summaries</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentVideos.map((video) => (
          <div key={video.id} className="flex items-center gap-4">
            <div className="relative">
                <Image
                    src={video.thumbnail}
                    alt={`Thumbnail for ${video.title}`}
                    width={160}
                    height={90}
                    data-ai-hint={video.thumbnailHint}
                    className="rounded-md object-cover aspect-video"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-md">
                    <PlayCircle className="w-8 h-8 text-white/80"/>
                </div>
            </div>
            <div className="flex-1">
              <p className="font-semibold leading-tight line-clamp-2">{video.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{video.date}</p>
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full" asChild>
            <Link href="#">View all summaries</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
