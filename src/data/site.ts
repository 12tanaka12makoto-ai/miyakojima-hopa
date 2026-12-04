export const site = {
  name: 'ホパ都島',
  tagline: '都島区の暮らし・お悩み解決ナビ',
  description:
    '大阪市都島区の行政手続き、医療、住まい、教育とシニアの居場所を、近所の言葉で整理する地域メディアです。',
};

export const categories = [
  {
    slug: 'gyosei',
    name: '行政・手続き',
    description: '転入届、保険、手当など区役所まわり',
  },
  {
    slug: 'iryo',
    name: '医療・健康',
    description: '受診の目安、休日、かかりつけ',
  },
  {
    slug: 'sumai',
    name: '住まいのトラブル',
    description: '水漏れ、騒音、賃貸の連絡順',
  },
  {
    slug: 'kyoiku',
    name: '教育・シニア',
    description: '子どもの放課後とシニアの居場所',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
export type CategoryName = (typeof categories)[number]['name'];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function categoryByName(name: string) {
  return categories.find((category) => category.name === name);
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
