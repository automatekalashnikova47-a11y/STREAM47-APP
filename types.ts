
export interface StreamLink {
  id: string;
  name: string;
  url: string;
  type: 'iframe' | 'hls' | 'youtube' | 'mp4';
  quality: '4K' | '1080p' | '720p';
}

export interface LiveStream {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  viewerCount: string;
  isLive: boolean;
  startTime?: string;
  league: string;
  homeTeam?: string;
  awayTeam?: string;
  actionStatus?: 'live' | 'highlights' | 'off'; // Admin toggle
  links?: StreamLink[];
}

export interface Channel {
  id: string;
  name: string;
  logo: string;
}

export interface AIResponse {
  text: string;
  sources: Array<{ web: { uri: string; title: string } }>;
}

export interface MatchScore {
  id: string;
  sport: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: 'LIVE' | 'FINAL' | 'UPCOMING';
  time?: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
}

export interface DiscoveryItem {
  name: string;
  id: string;
  description?: string;
}
