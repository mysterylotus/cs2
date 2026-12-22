export type Post = {
  slug: string;
  title: string;
  /** Who the post is by. The journal gets a filter for each name once there are two or more. */
  by: string;
  topic: 'Film' | 'Music' | 'Fashion' | 'Community' | 'Studio';
  /** YYYY-MM-DD */
  date: string;
  intro: string;
  /** A file in public/, such as /journal/my-photo.jpg. Leave it out for a text-only post. */
  image?: string;
  imageAlt?: string;
  body: string[];
  link?: { label: string; href: string };
};

// To add a post, copy one of these and change the words. The newest date shows first.
// Only publish names and photos with the person's written consent, and a parent's for anyone under 18.
const all: Post[] = [
  {
    slug: 'why-we-are-starting-a-journal', title: 'Why we are starting a journal', by: 'Creative Suppliers', topic: 'Studio', date: '2026-12-22',
    intro: 'A place for the people around us to say what they are making.',
    body: [
      'We work with filmmakers, models, musicians and organisers. Most of what they do never makes it on to a company website.',
      'So we are handing over the page. Each post comes from someone we work with, in their own words, about something they are making or have learned.',
      'We will keep them short, and add new ones as people send them in.'
    ]
  },
  {
    slug: 'some-offers-look-friendly', title: 'Some offers look friendly', by: 'The Fork', topic: 'Community', date: '2026-12-22',
    intro: 'Easy Money is a short animated film about money muling, and what it can cost a young person.',
    image: '/the-fork/img/friendly-offer.jpg', imageAlt: 'Illustration: a young man in a car talks to a woman through the open window.',
    body: [
      'Money muling is moving stolen money through your own bank account for someone else. It is often sold to young people as an easy way to make some cash.',
      'Easy Money is written by Stephen Akinsanya OBE, a criminal defence barrister, from cases he has defended. The film is in development.',
      'The plan is to make it with young people and screen it in schools.'
    ],
    link: { label: 'Read about Easy Money', href: '/the-fork/easy-money/' }
  }
];

export const posts: Post[] = [...all].sort((a, b) => b.date.localeCompare(a.date));
