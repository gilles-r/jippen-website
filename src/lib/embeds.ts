export type Platform = 'spotify' | 'soundcloud' | 'youtube' | 'bandcamp';

export const platformLabel: Record<Platform, string> = {
  spotify: 'Spotify',
  soundcloud: 'SoundCloud',
  youtube: 'YouTube',
  bandcamp: 'Bandcamp',
};

/** Turn a normal share URL into an embeddable iframe src. Returns null if it can't. */
export function embedSrc(platform: Platform, raw: string): string | null {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  switch (platform) {
    case 'spotify': {
      // https://open.spotify.com/(intl-xx/)?{track|album|playlist|artist|episode}/{id}
      const parts = u.pathname.split('/').filter(Boolean).filter((p) => !p.startsWith('intl-'));
      if (parts[0] === 'embed') return `https://open.spotify.com/${parts.join('/')}?autoplay=1`;
      if (parts.length < 2) return null;
      return `https://open.spotify.com/embed/${parts[0]}/${parts[1]}?autoplay=1`;
    }
    case 'youtube': {
      let id: string | null = null;
      if (u.hostname.includes('youtu.be')) id = u.pathname.slice(1);
      else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2];
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2];
      else id = u.searchParams.get('v');
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : null;
    }
    case 'soundcloud':
      if (u.hostname === 'w.soundcloud.com') return raw;
      return `https://w.soundcloud.com/player/?url=${encodeURIComponent(raw)}&auto_play=true&visual=false`;
    case 'bandcamp':
      // Must be the iframe src from Bandcamp's embed dialog (bandcamp.com/EmbeddedPlayer/...)
      return u.pathname.includes('EmbeddedPlayer') ? raw : null;
  }
}

export function defaultHeight(platform: Platform, raw: string): number {
  if (platform === 'spotify') return /\/(track|episode)\//.test(raw) ? 152 : 352;
  if (platform === 'soundcloud') return /\/sets\//.test(raw) ? 450 : 166;
  if (platform === 'bandcamp') return /tracklist=true/.test(raw) ? 472 : 120;
  return 0;
}
