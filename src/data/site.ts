import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import categories from './categories.json';

export { categories };
export const email = 'torahdose.uk@gmail.com';
export const youtubeId = 'CiY4EjXZssA';
const up = '/wp-content/uploads';

export const books = [
  {
    title: 'Preparation for Eternal Life',
    image: `${up}/2022/12/Untitled-750-×-500px-1-300x200.png`,
    href: 'https://www.amazon.co.uk/Preparation-Eternal-Life-Judaism-Repentance/dp/1712849301/',
    action: 'View on Amazon',
  },
  {
    title: "Rabbi Yaron Reuven's new book (Hebrew)",
    image: `${up}/2022/12/Copy-of-Untitled-750-×-500px-300x200.png`,
    href: `${up}/2023/01/R-Reuven-New-Book.pdf`,
    action: 'Download PDF',
  },
];

export const downloads = [
  { title: 'Parashat Haman', href: `${up}/2023/01/Parshat-Hamon-with-English.pdf` },
  { title: "Rabbi Yaron Reuven's Book", href: `${up}/2023/01/R-Reuven-New-Book.pdf` },
];

export const banner = `${up}/2022/12/unnamed.jpg`;
export const logo = `${up}/2023/01/torahdose-mini.png`;

/** True for external links, or once the file has been copied into public/. */
export const available = (path: string) =>
  path.startsWith('http') || existsSync(join(process.cwd(), 'public', path));

export const posts = async () =>
  (await getCollection('posts')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const category = (slug: string) => categories.find((c) => c.slug === slug)!;

export function categoryUrl(slug: string): string {
  const parts: string[] = [];
  for (let c = category(slug); c; c = category(c.parent!)) parts.unshift(c.slug);
  return `/category/${parts.join('/')}/`;
}

/** The category itself plus everything under it. */
export const within = (slug: string): string[] => [
  slug,
  ...categories.filter((c) => c.parent === slug).flatMap((c) => within(c.slug)),
];

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
