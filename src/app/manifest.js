import { site } from '@/data/site';

export default function manifest() {
  return {
    name: `${site.name} – ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#0B0F19',
    icons: [{ src: '/icon', sizes: '64x64', type: 'image/png' }],
  };
}
