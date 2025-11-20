import { PlaceHolderImages } from './placeholder-images';

export type RecentVideo = {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  thumbnailHint: string;
  date: string;
};

const videoThumb1 = PlaceHolderImages.find(p => p.id === 'video-thumb-1');
const videoThumb2 = PlaceHolderImages.find(p => p.id === 'video-thumb-2');
const videoThumb3 = PlaceHolderImages.find(p => p.id === 'video-thumb-3');

export const recentVideos: RecentVideo[] = [
  {
    id: '1',
    title: 'The Future of Artificial Intelligence',
    duration: '1:00',
    thumbnail: videoThumb1?.imageUrl || '',
    thumbnailHint: videoThumb1?.imageHint || '',
    date: '2 days ago',
  },
  {
    id: '2',
    title: 'Deep Dive into Quantum Computing',
    duration: '1:00',
    thumbnail: videoThumb2?.imageUrl || '',
    thumbnailHint: videoThumb2?.imageHint || '',
    date: '5 days ago',
  },
  {
    id: '3',
    title: 'A Journey Through the Amazon Rainforest',
    duration: '1:00',
    thumbnail: videoThumb3?.imageUrl || '',
    thumbnailHint: videoThumb3?.imageHint || '',
    date: '1 week ago',
  },
];
