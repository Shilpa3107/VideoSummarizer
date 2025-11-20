# Video Summarizer AI

This web application automatically converts long-form YouTube videos into engaging 60-second summary videos with AI-generated narration and animated highlights.

## Features

- **YouTube Integration**: Simply paste a YouTube URL to automatically fetch video details.
- **AI-Powered Summarization**: If a transcript is available, it generates a concise summary. If not, it uses the video's title and description as a fallback.
- **AI-Generated Narration**: Creates a natural-sounding voiceover for the summary using Text-to-Speech AI.
- **Dynamic Video Preview**: Presents the summary as animated text synchronized with the audio narration, creating a short video experience.

## Getting Started

This is a [Next.js](https://nextjs.org/) project.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation & Running the App

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Run the development server:**

    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the application.

## How It Works

1.  **Input a YouTube URL**: On the dashboard, enter the URL of any YouTube video.
2.  **Generate**: The app fetches the video's transcript (if available) or its title and description.
3.  **AI Processing**:
    - A Genkit flow sends the text content to an AI model to generate a concise summary.
    - Another flow takes the summary and uses a Text-to-Speech model to create narration audio.
4.  **View Output**: The generated summary and audio are presented in a video-style preview, ready for you to review, copy, or share.
# VideoSummarizer
