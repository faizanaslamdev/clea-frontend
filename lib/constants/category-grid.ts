import type { ProductFamily, SuitableFor } from '@/lib/api/chat-types';

/** Apparel ontology family, or a non-family shop shelf (Beauty / Accessories). */
export type CategoryShelf = ProductFamily | 'beauty' | 'accessories' | 'sport';

export interface CategoryGridEntry {
  /**
   * Stable React / preview key. Required when the same shelf appears twice
   * with different labels (e.g. T-skjorter + Skjorter both use `tops`).
   */
  id: string;
  /** Matching / gap-fill key — ProductFamily or beauty/accessories shelf. */
  shelf: CategoryShelf;
  /**
   * Optional catalog `product_family` for apparel gap-fills. Omitted for
   * beauty/accessories (those use `q` + segment=all instead).
   */
  family?: ProductFamily;
  /** Customer-facing Norwegian label shown on the tile. */
  label: string;
  /** Chat query fired when the tile is clicked. */
  query: string;
  /**
   * Optional catalog `q` used only when fetching tile preview photos.
   * Keeps chat entry copy (`query`) natural while steering image picks
   * toward representative products (e.g. real knit sweaters, not tanks).
   */
  previewQ?: string;
  /**
   * Optional brand filter for tile photos only — steers outdoor-heavy
   * families toward fashion CDNs (e.g. Nelly) without changing chat copy.
   */
  previewBrand?: string;
  /** Activity shelf (Sport og trening): photos and listing stay on that shelf. */
  activity?: 'sport';
  /** Card background gradient — from (top-left) → to (bottom-right). */
  accentFrom: string;
  accentTo: string;
}

function apparel(
  partial: Omit<CategoryGridEntry, 'shelf' | 'family'> & { family: ProductFamily },
): CategoryGridEntry {
  return { ...partial, shelf: partial.family, family: partial.family };
}

function shelfCard(
  partial: Omit<CategoryGridEntry, 'family'> & {
    shelf: 'beauty' | 'accessories';
  },
): CategoryGridEntry {
  return { ...partial };
}

/** Shared card definitions — reused by homepage and /shop where labels match. */
const CARDS = {
  jeansBukser: apparel({
    id: 'jeans-bukser',
    family: 'bottoms',
    label: 'Jeans & bukser',
    query: 'Vis meg jeans og bukser',
    previewQ: 'jeans',
    accentFrom: '#a4883f',
    accentTo: '#584a20',
  }),
  dresses: apparel({
    id: 'dresses',
    family: 'dresses',
    label: 'Kjoler',
    query: 'Vis meg kjoler',
    previewQ: 'kjole',
    accentFrom: '#7d5468',
    accentTo: '#432934',
  }),
  tees: apparel({
    id: 'tees',
    family: 'tops',
    label: 'T-skjorter',
    query: 'Vis meg t-skjorter',
    previewQ: 't-shirt',
    accentFrom: '#3d5068',
    accentTo: '#1f2938',
  }),
  tops: apparel({
    id: 'tops',
    family: 'tops',
    label: 'Topper',
    query: 'Vis meg topper',
    previewQ: 'top',
    accentFrom: '#436384',
    accentTo: '#22303f',
  }),
  /** Homepage label (plural «Gensere»). */
  knitwearHome: apparel({
    id: 'knitwear',
    family: 'knitwear',
    label: 'Gensere & strikk',
    query: 'Vis meg gensere og strikk',
    previewQ: 'genser',
    accentFrom: '#b06a45',
    accentTo: '#5f3826',
  }),
  /** Shop label (singular «Genser»). */
  knitwearShop: apparel({
    id: 'knitwear',
    family: 'knitwear',
    label: 'Genser & strikk',
    query: 'Vis meg gensere og strikk',
    previewQ: 'genser',
    accentFrom: '#b06a45',
    accentTo: '#5f3826',
  }),
  /** Homepage outerwear wording. */
  outerwearHome: apparel({
    id: 'outerwear',
    family: 'outerwear',
    label: 'Ytterjakker',
    query: 'Vis meg ytterjakker',
    previewQ: 'jakke',
    accentFrom: '#3c3f45',
    accentTo: '#1c1e21',
  }),
  /** Shop outerwear wording. */
  outerwearShop: apparel({
    id: 'outerwear',
    family: 'outerwear',
    label: 'Jakker',
    query: 'Vis meg jakker',
    previewQ: 'jakke',
    accentFrom: '#3c3f45',
    accentTo: '#1c1e21',
  }),
  footwear: apparel({
    id: 'footwear',
    family: 'footwear',
    label: 'Sko',
    query: 'Vis meg sko',
    previewQ: 'sko',
    accentFrom: '#2f6b64',
    accentTo: '#163531',
  }),
  /** Homepage-only winter tiles (sub-shelves of /shop/sko). */
  boots: apparel({
    id: 'boots',
    family: 'footwear',
    label: 'Boots & støvletter',
    query: 'Vis meg boots og støvletter',
    previewQ: 'boots',
    accentFrom: '#5a4636',
    accentTo: '#2b2119',
  }),
  sneakers: apparel({
    id: 'sneakers',
    family: 'footwear',
    label: 'Sneakers',
    query: 'Vis meg sneakers',
    previewQ: 'sneakers',
    accentFrom: '#3f5a52',
    accentTo: '#1d2b27',
  }),
  bags: apparel({
    id: 'bags',
    family: 'bags',
    label: 'Vesker',
    query: 'Vis meg vesker',
    previewQ: 'veske',
    accentFrom: '#52606d',
    accentTo: '#29303a',
  }),
  shirts: apparel({
    id: 'shirts',
    family: 'tops',
    label: 'Skjorter',
    query: 'Vis meg skjorter',
    previewQ: 'skjorte',
    accentFrom: '#4a6a8a',
    accentTo: '#243548',
  }),
  underwear: apparel({
    id: 'underwear',
    family: 'underwear',
    label: 'Undertøy',
    query: 'Vis meg undertøy',
    previewQ: 'undertøy',
    accentFrom: '#8a6a78',
    accentTo: '#4a3542',
  }),
  beauty: shelfCard({
    id: 'beauty',
    shelf: 'beauty',
    label: 'Beauty',
    query: 'Vis meg beauty og skjønnhet',
    previewQ: 'sminke',
    accentFrom: '#9a5f7a',
    accentTo: '#52283c',
  }),
  accessories: shelfCard({
    id: 'accessories',
    shelf: 'accessories',
    label: 'Accessories',
    query: 'Vis meg accessories og tilbehør',
    previewQ: 'belte',
    accentFrom: '#6b5f4a',
    accentTo: '#342e22',
  }),
  sport: {
    id: 'sport',
    shelf: 'sport',
    label: 'Sport & trening',
    query: 'Vis meg treningsklær',
    previewQ: 'trening',
    activity: 'sport',
    accentFrom: '#4f6b6a',
    accentTo: '#243534',
  },
} as const;

/**
 * Homepage "Hva leter du etter?" carousel — a curated, season-led edit of 12
 * cards (not the Shop hub list): outerwear, knitwear, boots and sneakers lead
 * in the cold months. Underwear/swim are deliberately not homepage tiles
 * (they stay in search and /shop). Each tile links via
 * {@link shopBrowseHrefForGridEntry}.
 */
export const CATEGORY_GRID_ENTRIES: readonly CategoryGridEntry[] = [
  CARDS.outerwearHome,
  CARDS.knitwearHome,
  CARDS.boots,
  CARDS.sneakers,
  CARDS.dresses,
  CARDS.jeansBukser,
  CARDS.shirts,
  CARDS.tops,
  CARDS.bags,
  CARDS.tees,
  CARDS.beauty,
  CARDS.accessories,
] as const;

export const HOMEPAGE_CATEGORY_CARD_COUNT = 12;

/**
 * /shop hub category cards — fixed 8-card list (same order for Dame and Herre
 * so the grid never reflows on gender toggle). Preview photos still filter by
 * audience via `suitableFor`.
 */
export const SHOP_CATEGORY_GRID: readonly CategoryGridEntry[] = [
  CARDS.jeansBukser,
  CARDS.tees,
  CARDS.tops,
  CARDS.outerwearShop,
  CARDS.footwear,
  CARDS.knitwearShop,
  CARDS.beauty,
  CARDS.bags,
  // Eight cards: two full rows of four. Sport & trening has no card (client,
  // 2 Dec); its shelf /shop/sport-trening still opens by link.
] as const;

export const SHOP_CATEGORY_CARD_COUNT = 8;

/**
 * @deprecated Prefer {@link SHOP_CATEGORY_CARD_COUNT} or
 * {@link HOMEPAGE_CATEGORY_CARD_COUNT}. Kept as the Shop card count for older
 * callers that assumed one shared size.
 */
export const CATEGORY_SECTION_CARD_COUNT = SHOP_CATEGORY_CARD_COUNT;

/** Dame/Herre aliases — identical order/labels; photos differ by audience. */
export const SHOP_CATEGORY_GRID_FEMALE: readonly CategoryGridEntry[] =
  SHOP_CATEGORY_GRID;

export const SHOP_CATEGORY_GRID_MALE: readonly CategoryGridEntry[] =
  SHOP_CATEGORY_GRID;

if (CATEGORY_GRID_ENTRIES.length !== HOMEPAGE_CATEGORY_CARD_COUNT) {
  throw new Error(
    `Homepage category grid must have ${HOMEPAGE_CATEGORY_CARD_COUNT} cards (got ${CATEGORY_GRID_ENTRIES.length})`,
  );
}

if (SHOP_CATEGORY_GRID.length !== SHOP_CATEGORY_CARD_COUNT) {
  throw new Error(
    `Shop category grid must have ${SHOP_CATEGORY_CARD_COUNT} cards (got ${SHOP_CATEGORY_GRID.length})`,
  );
}

/** Fixed card/chip count for Dame and Herre on /shop. */
export const SHOP_CATEGORY_GRID_COUNT = SHOP_CATEGORY_GRID.length;

/** Shop Dame/Herre grids — equal length so the carousel never reflows. */
export function categoryGridForShop(
  _suitableFor: SuitableFor,
): readonly CategoryGridEntry[] {
  return SHOP_CATEGORY_GRID;
}
