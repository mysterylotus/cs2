export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  summary: string;
  role?: string;
  image: string;
  youtubeId?: string;
  externalUrl?: string;
  client?: string;
  featured?: boolean;
  details?: string[];
};

const yt = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

// Add a new project by copying an object and changing its details.
// Use an image URL or add an image to public/images and use /images/your-file.jpg.
// For video projects, youtubeId enables the player on the project detail page only.
// Only projects marked featured are shown on the site. The rest stay here, unlisted.
// Roles and dates follow the credits sheet. Leave role out if it is not confirmed.
export const projects: Project[] = [
  {
    slug: 'bia-london', title: 'London', category: 'Music video', year: '2022', client: 'BIA ft. J. Cole',
    summary: 'Music video for BIA featuring J. Cole.',
    role: 'Assistant producer', image: yt('gZFmMoeU5m0'), youtubeId: 'gZFmMoeU5m0',
    externalUrl: 'https://www.youtube.com/watch?v=gZFmMoeU5m0', featured: true
  },
  {
    slug: 'outernet-london', title: 'Outernet London', category: 'Immersive experience', year: '2023',
    summary: 'Outernet London is an immersive venue and public space in central London, built around large LED screens.',
    role: 'Sales team assistant', image: 'https://images.squarespace-cdn.com/content/v1/62bb5e6a3cce6f4da53c45cb/1694616548889-5GNMPHFQN8XSV24T3L4G/Outernet+London+Now+Building+interior+LED.jpg',
    externalUrl: 'https://www.outernet.com/', featured: true,
    details: ['Supported the sales team at Outernet London.']
  },
  {
    slug: 'harold-fry', title: 'The Unlikely Pilgrimage of Harold Fry', category: 'Feature film', year: '2023', client: 'Film4 / BFI',
    summary: 'Feature film production starring Jim Broadbent.', role: 'Base runner, promoted to third assistant director',
    image: 'https://m.media-amazon.com/images/M/MV5BMjEyNzg2NTYtZDlhOS00OWNiLWE4ODktOGEzMzYxMTZlYjUxXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
    externalUrl: 'https://www.imdb.com/title/tt10048004/', featured: true,
    details: ['Feature film directed by Hettie Macdonald.', 'Production credit: base runner, promoted to third assistant director during the production.']
  },
  {
    slug: 'headie-one-2-chains', title: '2 Chainz', category: 'Music video', year: '2021', client: 'Headie One',
    summary: 'Music video for Headie One.', image: yt('In1dvR1QUig'), youtubeId: 'In1dvR1QUig', externalUrl: 'https://www.youtube.com/watch?v=In1dvR1QUig', featured: true
  },
  {
    slug: 'odunsi-half-a-tab', title: 'Half A Tab', category: 'Music video', year: '2021', client: 'Odunsi (The Engine)',
    summary: 'Music video for Odunsi.', role: 'Runner', image: yt('SOqQ8iQcHUc'), youtubeId: 'SOqQ8iQcHUc', externalUrl: 'https://www.youtube.com/watch?v=SOqQ8iQcHUc'
  },
  {
    slug: 'kelvyn-colt-problem', title: 'Problem Yeah I Know', category: 'Music video', year: '2021', client: 'Kelvyn Colt',
    summary: 'Music video for Kelvyn Colt.', role: 'Production assistant', image: yt('djdm3RiLcEQ'), youtubeId: 'djdm3RiLcEQ', externalUrl: 'https://www.youtube.com/watch?v=djdm3RiLcEQ'
  },
  {
    slug: 'v9-change', title: 'Change', category: 'Music video', year: '2021', client: 'V9',
    summary: 'Music video for V9, released via GRM Daily.', role: 'Runner', image: yt('llYZ0QKv-64'), youtubeId: 'llYZ0QKv-64', externalUrl: 'https://www.youtube.com/watch?v=llYZ0QKv-64'
  },
  {
    slug: 'kelvyn-colt-rage', title: 'Rage', category: 'Music video', year: '2021', client: 'Kelvyn Colt',
    summary: 'Music video for Kelvyn Colt.', role: 'Runner', image: yt('MZ6_srIPJeM'), youtubeId: 'MZ6_srIPJeM', externalUrl: 'https://www.youtube.com/watch?v=MZ6_srIPJeM'
  },
  {
    slug: 'coppafeel-prettybird', title: 'Know Yourself', category: 'Branded film', year: '2021', client: 'CoppaFeel!',
    summary: 'Branded film for CoppaFeel!, produced by PrettyBird.', role: 'Production runner', image: yt('yLwtzZ6mpig'), youtubeId: 'yLwtzZ6mpig', externalUrl: 'https://www.youtube.com/watch?v=yLwtzZ6mpig', featured: true
  },
  {
    slug: 'tm-lewin-back', title: "We've Got Your Back", category: 'Commercial', year: '2021', client: 'T.M.Lewin',
    summary: 'Commercial for T.M.Lewin, directed by Helena Charlton-Jones.', role: 'Runner', image: yt('6fl8NQQGT1A'), youtubeId: '6fl8NQQGT1A', externalUrl: 'https://www.youtube.com/watch?v=6fl8NQQGT1A'
  },
  {
    slug: 'kate-moss-coach', title: 'The Rogue Bag', category: 'Fashion film', year: '2021', client: 'Kate Moss x Coach',
    summary: "Campaign for Coach's Rogue bag, directed by Juergen Teller.", role: 'Production assistant', image: yt('GgwZup_H540'), youtubeId: 'GgwZup_H540', externalUrl: 'https://www.youtube.com/watch?v=GgwZup_H540', featured: true
  },
  {
    slug: 'workplace-meta', title: 'Workplace', category: 'Branded content', year: '2022', client: 'Meta',
    summary: 'Marketing materials for Workplace from Meta.', role: 'Runner', image: yt('BcsYoDv6d_8'), youtubeId: 'BcsYoDv6d_8', externalUrl: 'https://www.youtube.com/watch?v=BcsYoDv6d_8'
  },
  {
    slug: 'nsg-tonight', title: 'Tonight', category: 'Music video', year: '2023', client: 'NSG ft. Libianca & Jae5',
    summary: 'Music video for NSG featuring Libianca and Jae5.', role: 'Casting assistant', image: yt('SGYgVuRsvY8'), youtubeId: 'SGYgVuRsvY8', externalUrl: 'https://www.youtube.com/watch?v=SGYgVuRsvY8'
  },
  {
    slug: 'very-short-film-about-longing', title: 'A Very Short Film About Longing', category: 'Television', year: '2022', client: 'BBC / DMC Films',
    summary: 'Short form drama production directed by Eimear McBride.', role: 'Third assistant director and production assistant',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://www.imdb.com/title/tt29264676/'
  },
  {
    slug: 'count-abdulla', title: 'Count Abdulla', category: 'Television', year: '2022', client: 'Fudge Park / ITVX',
    summary: 'Scripted television production directed by Asim Abbasi.', role: 'Third assistant director, promoted to second assistant director during the shoot',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://www.youtube.com/watch?v=EjkSTLmPbI8'
  },
  {
    slug: 'long-way-home', title: 'A Long Way to Come Home', category: 'Television', year: '2023',
    summary: 'Screen project released in 2023.', role: 'Location manager',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://letterboxd.com/film/a-long-way-to-come-home/'
  },
  {
    slug: 'live-events', title: 'Live events', category: 'Live experience', client: 'Festivals, galas and live activations',
    summary: 'On the ground production support for live events, from festivals to technical delivery.', role: 'Production and AV support',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85'
  },
  {
    slug: 'talent', title: 'Talent', category: 'Talent and performance', client: 'Representation',
    summary: 'Represented model and performer work across runway, editorial and on camera performance.', role: 'Talent representation',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
    externalUrl: 'mailto:accounts@creativesuppliers.co?subject=Talent%20booking'
  }
];

export const selectedProjects = projects.filter((project) => project.featured);
