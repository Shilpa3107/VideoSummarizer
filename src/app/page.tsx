import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Film, BrainCircuit, Clapperboard } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Film className="w-8 h-8 text-primary" />,
    title: 'YouTube Integration',
    description: 'Simply paste a YouTube URL and our AI will get to work.',
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Summaries',
    description: 'Generate concise, key-point summaries from long videos in seconds.',
  },
  {
    icon: <Clapperboard className="w-8 h-8 text-primary" />,
    title: 'Engaging Video Shorts',
    description: 'Automatically create 60-second summary videos with narration and highlights.',
  },
];

const appScreenshot = PlaceHolderImages.find(p => p.id === 'app-screenshot');

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Turn YouTube Videos into AI-Powered Shorts
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Our platform automatically converts long-form YouTube content into engaging 60-second summary videos with AI narration and animated highlights.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/dashboard">
                      Get Started Free
                    </Link>
                  </Button>
                </div>
              </div>
              {appScreenshot && (
                 <Image
                    src={appScreenshot.imageUrl}
                    width={600}
                    height={400}
                    alt={appScreenshot.description}
                    data-ai-hint={appScreenshot.imageHint}
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-2xl"
                  />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Unlock the Power of AI Video Creation</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Focus on your content, let us handle the editing. Our AI tools are designed to save you time and create stunning video summaries effortlessly.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
              {features.map((feature) => (
                <div key={feature.title} className="grid gap-1 text-center">
                  <div className="flex justify-center items-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center w-full h-16 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Video Summarizer AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
