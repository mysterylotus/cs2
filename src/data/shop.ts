// Everything on the Mystery Lotus page that changes often lives here.

// ---------- Clothing ----------
// `paymentLink` is a Stripe Payment Link (https://buy.stripe.com/...). Sizes and the
// delivery address are collected on Stripe's page, so set them up on the link itself.
// Put photos in /public/mystery-lotus and use '/mystery-lotus/your-photo.jpg'.
export type ClothingItem = {
  slug: string;
  name: string;
  description: string;
  sizes: string[];
  price?: number; // in pounds
  image?: string;
  imageAlt?: string;
  paymentLink?: string;
  pairsWith?: string; // slug of an incense below
};

// Example:
// { slug: 'lotus-tee', name: 'Lotus tee', description: 'Heavy cotton.', sizes: ['S', 'M', 'L'],
//   price: 30, image: '/mystery-lotus/lotus-tee.jpg', imageAlt: 'Black tee with a lotus print',
//   paymentLink: 'https://buy.stripe.com/...', pairsWith: 'sandalwood-small' }
export const clothing: ClothingItem[] = [];

// UK online shops must show who is selling, delivery costs and how to return things.
// Buy buttons stay off until address, delivery and returns are all filled in.
export type Seller = { name: string; email: string; address?: string; delivery?: string; returns?: string };
export const seller: Seller = { name: 'The Creative Suppliers Ltd', email: 'accounts@creativesuppliers.co' };

// ---------- Incense (sold by Lotus Zen Incense, not by us) ----------
export type Incense = { slug: string; name: string; maker: string; scent: string; detail: string; price: number; url: string };

export const incenseCheckedOn = '29 December 2026';
export const incense: Incense[] = [
  { slug: 'sandalwood-small', name: 'Sandalwood Fu-in', maker: 'Minorien, Japan', scent: 'Woody, warm and creamy', detail: 'Small box, about 60 sticks, 25 minutes each', price: 14.95, url: 'https://lotuszenincense.co.uk/products/sandalwood-fu-in-small-box-fu-in-by-minorien' },
  { slug: 'frankincense-small', name: 'Frankincense Fu-in', maker: 'Minorien, Japan', scent: 'Resinous, dry and bold', detail: 'Small box, about 50 sticks, 25 minutes each', price: 14.95, url: 'https://lotuszenincense.co.uk/products/frankincense-fu-in-small-box-fu-in-by-minorien' },
  { slug: 'aloeswood-small', name: 'Aloeswood Fu-in', maker: 'Minorien, Japan', scent: 'Deep, rich and bitter-sweet', detail: 'Small box, about 45 sticks, 25 minutes each', price: 22.95, url: 'https://lotuszenincense.co.uk/products/aloeswood-fu-in-small-box-fu-in-by-minorien' },
  { slug: 'sandalwood-mini', name: 'Sandalwood Fu-in mini', maker: 'Minorien, Japan', scent: 'Soft, sweet sandalwood', detail: 'Mini box, 20 short sticks, 12 minutes each', price: 7.95, url: 'https://lotuszenincense.co.uk/products/sandalwood-fu-in-mini-box-fu-in-by-minorien' },
];

// ---------- Listen ----------
// Use the address inside the provider's own "Embed" code, for music you own or have the right to share.
export type Track = { title: string; detail: string; embedUrl: string };
export const tracks: Track[] = [
  { title: 'Àkàndá', detail: 'Featured artist, on Spotify', embedUrl: 'https://open.spotify.com/embed/artist/4aMb4fjoa5B2oy9qC1Y4kj' },
];

// ---------- Rules ----------
const urlOf = (value?: string) => { try { return value ? new URL(value) : null; } catch { return null; } };

// Stripe test links only count while developing, so a test checkout can never go live by accident.
export function isPaymentLink(value: string | undefined, allowTest = false) {
  const url = urlOf(value);
  if (!url || url.protocol !== 'https:' || url.hostname !== 'buy.stripe.com' || url.pathname.length < 2) return false;
  return allowTest || !url.pathname.startsWith('/test_');
}

export function canBuy(item: ClothingItem, from: Seller, allowTest = false) {
  return Boolean(item.image && item.price && item.price > 0 && isPaymentLink(item.paymentLink, allowTest)
    && from.address && from.delivery && from.returns);
}

const PLAYER_HOSTS = ['www.youtube-nocookie.com', 'open.spotify.com', 'w.soundcloud.com', 'bandcamp.com'];

// Returns a safe player address, or null for a provider we do not know. Autoplay is always switched off.
export function playerUrl(track: Track) {
  const url = urlOf(track.embedUrl);
  if (!url || url.protocol !== 'https:') return null;
  if (url.hostname === 'www.youtube.com') url.hostname = 'www.youtube-nocookie.com';
  if (!PLAYER_HOSTS.includes(url.hostname)) return null;
  url.searchParams.delete('autoplay');
  url.searchParams.delete('auto_play');
  if (url.hostname === 'w.soundcloud.com') url.searchParams.set('auto_play', 'false');
  return url.toString();
}

export const formatPrice = (pounds: number) => `£${pounds.toFixed(2)}`;
