
import { LiveStream, Channel, MatchScore, Article } from './types';

export const CATEGORIES = [
  'All', 'Football', 'Basketball', 'Cricket', 'UFC', 'Tennis', 'Formula 1', 'NFL', 'Boxing', 'News', 'Analysis'
];

export const CATEGORY_ICONS: Record<string, string> = {
  'All': 'fa-grip-vertical',
  'Football': 'fa-soccer-ball',
  'Basketball': 'fa-basketball',
  'Cricket': 'fa-baseball-bat-ball',
  'UFC': 'fa-hand-fist',
  'Tennis': 'fa-table-tennis-paddle-ball',
  'Formula 1': 'fa-flag-checkered',
  'NFL': 'fa-football',
  'Boxing': 'fa-mitten',
  'News': 'fa-newspaper',
  'Analysis': 'fa-chart-line'
};

const DEFAULT_LINKS = [
  { id: 'l1', name: 'Server 1 (Primary)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', type: 'youtube', quality: '4K' },
  { id: 'l2', name: 'Server 2 (HLS)', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', type: 'hls', quality: '1080p' },
  { id: 'l3', name: 'Server 3 (Embed)', url: 'https://example.com/embed', type: 'iframe', quality: '1080p' },
] as any;

export const MOCK_CHANNELS: Channel[] = [
  { id: 'c1', name: 'Athletica One', logo: 'A1' },
  { id: 'c2', name: 'Sports Max', logo: 'MX' },
  { id: 'c3', name: 'Global Arena', logo: 'GA' },
  { id: 'c4', name: 'Velocity TV', logo: 'VT' },
];

export const MOCK_STREAMS: LiveStream[] = [
  {
    id: 's1',
    title: 'Premier League: Manchester City vs Liverpool',
    category: 'Football',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800',
    viewerCount: '1.2M',
    isLive: true,
    league: 'Premier League',
    homeTeam: 'Man City',
    awayTeam: 'Liverpool',
    actionStatus: 'live',
    links: DEFAULT_LINKS
  },
  {
    id: 's2',
    title: 'NBA: Los Angeles Lakers vs Golden State Warriors',
    category: 'Basketball',
    thumbnail: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800',
    viewerCount: '850K',
    isLive: true,
    league: 'NBA',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    actionStatus: 'live',
    links: DEFAULT_LINKS
  },
  {
    id: 's6',
    title: 'ICC World Cup: India vs Australia',
    category: 'Cricket',
    thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    viewerCount: '4.5M',
    isLive: true,
    league: 'ICC World Cup',
    homeTeam: 'India',
    awayTeam: 'Australia',
    actionStatus: 'live',
    links: DEFAULT_LINKS
  },
  {
    id: 's3',
    title: 'Wimbledon Final: Djokovic vs Alcaraz',
    category: 'Tennis',
    thumbnail: 'https://images.unsplash.com/photo-1592709823125-a191f07a2a5e?auto=format&fit=crop&q=80&w=800',
    viewerCount: '400K',
    isLive: false,
    startTime: 'Today, 20:00',
    league: 'Grand Slam',
    actionStatus: 'off',
    links: DEFAULT_LINKS
  },
  {
    id: 's4',
    title: 'UFC 305: Main Event - O\'Malley vs Dvalishvili',
    category: 'UFC',
    thumbnail: 'https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?auto=format&fit=crop&q=80&w=800',
    viewerCount: '2.1M',
    isLive: true,
    league: 'UFC',
    actionStatus: 'highlights',
    links: [{ id: 'h1', name: 'Highlights', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', type: 'youtube', quality: '1080p' }] as any
  },
  {
    id: 's5',
    title: 'F1: Monaco Grand Prix - Main Race',
    category: 'Formula 1',
    thumbnail: 'https://images.unsplash.com/photo-1530681954414-872dfe2936a6?auto=format&fit=crop&q=80&w=800',
    viewerCount: '600K',
    isLive: false,
    startTime: 'Tomorrow, 15:00',
    league: 'Formula 1',
    actionStatus: 'off'
  }
];

export const MOCK_SCORES: MatchScore[] = [
  { id: '1', sport: 'Football', homeTeam: 'LIV', awayTeam: 'MCI', homeScore: 2, awayScore: 1, status: 'LIVE', time: "78'" },
  { id: '2', sport: 'Basketball', homeTeam: 'LAL', awayTeam: 'GSW', homeScore: 102, awayScore: 98, status: 'FINAL' },
  { id: '3', sport: 'Cricket', homeTeam: 'IND', awayTeam: 'AUS', homeScore: 284, awayScore: 210, status: 'LIVE', time: "34.2 Ov" },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'a1',
    title: 'Tactical Analysis: How Manchester City Broke Liverpool\'s High Press',
    category: 'Analysis',
    excerpt: 'A deep dive into the tactical adjustments made by Pep Guardiola in the second half that neutralized Klopp\'s intense Gegenpressing.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    author: 'Tactics Hub',
    date: '3 Hours Ago'
  },
  {
    id: 'a2',
    title: 'UFC 305 Preview: Can O\'Malley Defend Against the Machine?',
    category: 'UFC',
    excerpt: 'The bantamweight champion faces his toughest stylistic challenge yet in Merab Dvalishvili. We look at the grappling vs striking metrics.',
    imageUrl: 'https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?auto=format&fit=crop&q=80&w=800',
    author: 'Fight Weekly',
    date: '5 Hours Ago'
  },
  {
    id: 'a3',
    title: 'Wimbledon: A Changing of the Guard in Men\'s Tennis',
    category: 'Tennis',
    excerpt: 'As Alcaraz continues his dominance, the age of the Big Three feels more like history than reality. What\'s next for the sport?',
    imageUrl: 'https://images.unsplash.com/photo-1622279457486-62dcc4a497a8?auto=format&fit=crop&q=80&w=800',
    author: 'Court Report',
    date: 'Yesterday'
  }
];
