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
export const projects: Project[] = [
  {
    slug: 'bia-london', title: 'London', category: 'Music video', year: '2022', client: 'BIA ft. J. Cole',
    summary: 'A music video collaboration with a bold visual world and a transatlantic point of view.',
    role: 'Production', image: yt('gZFmMoeU5m0'), youtubeId: 'gZFmMoeU5m0',
    externalUrl: 'https://www.youtube.com/watch?v=gZFmMoeU5m0', featured: true,
    details: ['Music video for BIA featuring J. Cole.', 'The project brings together performance, pace and a polished visual language.']
  },
  {
    slug: 'outernet-london', title: 'Outernet London', category: 'Immersive experience', year: '2023',
    summary: 'An immersive public space where architecture, motion and large scale screens meet.',
    role: 'Production and creative support', image: 'https://images.squarespace-cdn.com/content/v1/62bb5e6a3cce6f4da53c45cb/1694616548889-5GNMPHFQN8XSV24T3L4G/Outernet+London+Now+Building+interior+LED.jpg',
    externalUrl: 'https://www.outernet.com/', featured: true,
    details: ['A high impact audiovisual environment in central London.', 'A project focused on the relationship between moving image, public space and audience.']
  },
  {
    slug: 'harold-fry', title: 'The Unlikely Pilgrimage of Harold Fry', category: 'Feature film', year: '2023', client: 'Film4 / BFI',
    summary: 'Feature film production starring Jim Broadbent.', role: 'Base runner and third assistant director',
    image: 'https://m.media-amazon.com/images/M/MV5BMjEyNzg2NTYtZDlhOS00OWNiLWE4ODktOGEzMzYxMTZlYjUxXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
    externalUrl: 'https://www.imdb.com/title/tt10048004/', featured: true,
    details: ['Feature film directed by Hettie Macdonald.', 'Production credit: base runner and third assistant director.']
  },
  {
    slug: 'headie-one-2-chains', title: '2 Chains', category: 'Music video', year: '2021', client: 'Headie One',
    summary: 'Music video production with a direct, performance led visual style.', role: 'Production', image: yt('In1dvR1QUig'), youtubeId: 'In1dvR1QUig', externalUrl: 'https://www.youtube.com/watch?v=In1dvR1QUig', featured: true
  },
  {
    slug: 'odunsi-half-a-tab', title: 'Half A Tab', category: 'Music video', year: '2021', client: 'Odunsi (The Engine)',
    summary: 'A music video built around atmosphere, colour and a distinct artist identity.', role: 'Production', image: yt('SOqQ8iQcHUc'), youtubeId: 'SOqQ8iQcHUc', externalUrl: 'https://www.youtube.com/watch?v=SOqQ8iQcHUc'
  },
  {
    slug: 'kelvyn-colt-problem', title: 'Problem Yeah I Know', category: 'Music video', year: '2021', client: 'Kelvyn Colt',
    summary: 'Music video production.', role: 'Production', image: yt('djdm3RiLcEQ'), youtubeId: 'djdm3RiLcEQ', externalUrl: 'https://www.youtube.com/watch?v=djdm3RiLcEQ'
  },
  {
    slug: 'v9-change', title: 'Change', category: 'Music video', year: '2021', client: 'V9',
    summary: 'A sharp, high energy music video released via GRM Daily.', role: 'Production', image: yt('llYZ0QKv-64'), youtubeId: 'llYZ0QKv-64', externalUrl: 'https://www.youtube.com/watch?v=llYZ0QKv-64'
  },
  {
    slug: 'kelvyn-colt-rage', title: 'Rage', category: 'Music video', year: '2023', client: 'Kelvyn Colt',
    summary: 'Music video production.', role: 'Production', image: yt('MZ6_srIPJeM'), youtubeId: 'MZ6_srIPJeM', externalUrl: 'https://www.youtube.com/watch?v=MZ6_srIPJeM'
  },
  {
    slug: 'coppafeel-prettybird', title: 'PrettyBird', category: 'Branded film', year: '2021', client: 'CoppaFeel!',
    summary: 'Campaign film created to help a vital message connect with its audience.', role: 'Production support', image: yt('6GyXY9CYZLo'), youtubeId: '6GyXY9CYZLo', externalUrl: 'https://www.youtube.com/watch?v=6GyXY9CYZLo', featured: true
  },
  {
    slug: 'tm-lewin-back', title: "We've Got Your Back", category: 'Commercial', year: '2021', client: 'T.M.Lewin',
    summary: 'Commercial campaign directed by Charlton-Jones.', role: 'Production', image: yt('m_bwPls_gAQ'), youtubeId: 'm_bwPls_gAQ', externalUrl: 'https://www.youtube.com/watch?v=m_bwPls_gAQ'
  },
  {
    slug: 'kate-moss-coach', title: 'The Rogue Bag', category: 'Fashion film', year: '2021', client: 'Kate Moss x Coach',
    summary: 'Fashion campaign built around product, personality and movement.', role: 'Production', image: yt('BPXtVB2Qp-I'), youtubeId: 'BPXtVB2Qp-I', externalUrl: 'https://www.youtube.com/watch?v=BPXtVB2Qp-I', featured: true
  },
  {
    slug: 'workplace-meta', title: 'Workplace', category: 'Branded content', year: '2021', client: 'Meta',
    summary: 'A brand film for Workplace from Meta.', role: 'Production', image: yt('jWGh3ekwA30'), youtubeId: 'jWGh3ekwA30', externalUrl: 'https://www.youtube.com/watch?v=jWGh3ekwA30'
  },
  {
    slug: 'nsg-tonight', title: 'Tonight', category: 'Music video', year: '2021', client: 'NSG ft. Libianca & Jae5',
    summary: 'Music video production for a collaborative release.', role: 'Production', image: yt('7U8dPeTwGO0'), youtubeId: '7U8dPeTwGO0', externalUrl: 'https://www.youtube.com/watch?v=7U8dPeTwGO0'
  },
  {
    slug: 'very-short-film-about-longing', title: 'A Very Short Film About Longing', category: 'Television', year: '2022', client: 'BBC / DMC Films',
    summary: 'Short form drama production directed by Eimear McBride.', role: 'Third assistant director and production assistant',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://www.imdb.com/title/tt29264676/'
  },
  {
    slug: 'count-abdulla', title: 'Count Abdulla', category: 'Television', year: '2022', client: 'Fudge Park / Channel 4',
    summary: 'Scripted television production directed by Asim Abbasi.', role: 'Third assistant director',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://www.youtube.com/watch?v=Xw78Tj1J-hU'
  },
  {
    slug: 'long-way-home', title: 'A Long Way to Come Home', category: 'Television', year: '2023',
    summary: 'Screen project released in 2023.', role: 'Location manager',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85', externalUrl: 'https://letterboxd.com/film/a-long-way-to-come-home/'
  },
  {
    slug: 'live-events', title: 'Live events', category: 'Live experience', client: 'Festivals, galas and live activations',
    summary: 'On the ground production support for live events, from festivals to technical delivery.', role: 'Production and AV support',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85', featured: true
  },
  {
    slug: 'talent', title: 'Talent', category: 'Talent and performance', client: 'Representation',
    summary: 'Represented model and performer work across runway, editorial and on camera performance.', role: 'Talent representation',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
    externalUrl: 'mailto:accounts@creativesuppliers.co?subject=Talent%20booking'
  }
];
