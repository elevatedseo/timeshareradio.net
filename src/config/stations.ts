// Station harness config. Clone a station by copying one entry and changing fields.
// Backend phase: this moves to D1 tenants table, slug = tenant key.
export interface StationConfig {
  slug: string; name: string; callSign: string; frequency: string; city: string; state: string;
  owner: string; logoText: string; colors: { primary: string; accent: string; bg: string };
  streamUrl: string; website: string; genres: string[]; rules: string[];
  plan: 'free' | 'pro'; customDomain?: string;
  pricing: { priorityReview: number; interview: number; featured: number; airplayCampaign: number; proMonthly: number };
  split: { station: number; platform: number };
  staff: { name: string; role: string }[];
}
export const stations: StationConfig[] = [
  {
    slug: 'boss-fm', name: '95.7 The Boss', callSign: 'KOWN', frequency: '95.7 FM',
    city: 'Omaha', state: 'NE', owner: 'William King', logoText: '95.7 THE BOSS',
    colors: { primary: '#f24822', accent: '#ffb199', bg: '#120806' },
    streamUrl: 'https://stream.zeno.fm/caw4422p64zuv', website: 'https://957fmtheboss.com/',
    genres: ['Hip-Hop', 'R&B', 'Soul', 'Gospel', 'Local Omaha'],
    rules: ['One song per submission', 'Clean radio edit required', 'You must own or control the rights', 'No guaranteed airplay. Paid promotion is disclosed.'],
    plan: 'free', customDomain: 'submit.957fmtheboss.com',
    pricing: { priorityReview: 100, interview: 250, featured: 500, airplayCampaign: 500, proMonthly: 99 },
    split: { station: 75, platform: 25 },
    staff: [{ name: 'William King', role: 'Owner / Program Director' }, { name: 'Music Director', role: 'Reviewer' }],
  },
  {
    slug: 'your-station', name: 'Your Station', callSign: 'CALL', frequency: '00.0 FM',
    city: 'Your City', state: 'ST', owner: 'Station Owner', logoText: 'YOUR STATION',
    colors: { primary: '#f24822', accent: '#ffb199', bg: '#120806' },
    streamUrl: '', website: '', genres: ['Your Format'],
    rules: ['One song per submission', 'Clean radio edit required', 'No guaranteed airplay. Paid promotion is disclosed.'],
    plan: 'free',
    pricing: { priorityReview: 100, interview: 250, featured: 500, airplayCampaign: 500, proMonthly: 99 },
    split: { station: 75, platform: 25 },
    staff: [{ name: 'Program Director', role: 'Reviewer' }],
  },
];
export const pilot = stations[0];
