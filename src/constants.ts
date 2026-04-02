import { Song, Playlist } from './types';

export const MOCK_SONGS: Song[] = [
  {
    id: '1',
    title: 'Midnight City',
    artist: 'M83',
    album: 'Hurry Up, We\'re Dreaming',
    duration: '4:03',
    coverUrl: 'https://picsum.photos/seed/m83/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    title: 'Starboy',
    artist: 'The Weeknd',
    album: 'Starboy',
    duration: '3:50',
    coverUrl: 'https://picsum.photos/seed/weeknd/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '3:20',
    coverUrl: 'https://picsum.photos/seed/afterhours/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: '4',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: '3:23',
    coverUrl: 'https://picsum.photos/seed/dualipa/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
  {
    id: '5',
    title: 'Save Your Tears',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '3:35',
    coverUrl: 'https://picsum.photos/seed/saveyourtears/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  },
];

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'p1',
    name: 'Today\'s Top Hits',
    description: 'The hottest tracks right now.',
    coverUrl: 'https://picsum.photos/seed/tophits/300/300',
    songs: MOCK_SONGS,
  },
  {
    id: 'p2',
    name: 'Chill Vibes',
    description: 'Relax and unwind with these smooth tracks.',
    coverUrl: 'https://picsum.photos/seed/chill/300/300',
    songs: MOCK_SONGS.slice(0, 3),
  },
  {
    id: 'p3',
    name: 'Workout Energy',
    description: 'Get your heart rate up.',
    coverUrl: 'https://picsum.photos/seed/workout/300/300',
    songs: MOCK_SONGS.slice(2, 5),
  },
];
