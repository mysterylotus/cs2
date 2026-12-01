export type ReuseOrg = {
  name: string;
  type: string;
  area?: string;
  text: string;
  url?: string;
};

// Add an organisation by copying an object and changing its details.
// Keep the text short and plain. Leave out `area` or `url` if you do not have them.
export const reuseTypes = [
  'Set and prop exchange',
  'Clearance and salvage',
  'Storage and hire',
  'Scrapstore',
  'Network',
  'General exchange',
  'Textiles',
  'Support',
];

export const reuseOrgs: ReuseOrg[] = [
  { name: 'Set Exchange', type: 'Set and prop exchange', area: 'UK, online', url: 'https://set-exchange.co.uk', text: 'Free message board for re-homing unwanted sets, props and costumes from theatre, TV, film and events. Open to all.' },
  { name: 'The Props List', type: 'Set and prop exchange', area: 'UK, online', url: 'https://thepropslist.co.uk', text: 'Community database of props cupboards, costume stores and set warehouses across the UK. Free to use.' },
  { name: 'Used Creative', type: 'Set and prop exchange', text: 'Marketplace for pre-loved sets, props, displays and furnishings from TV, film, theatre, retail, events, fashion and music.' },
  { name: 'SetSwap', type: 'Set and prop exchange', url: 'https://www.linkedin.com/company/setswap', text: 'Platform for film and TV. Buy and sell used sets and materials, or rent out built sets while they sit idle.' },
  { name: 'Film Bang Reuse Hub', type: 'Set and prop exchange', area: 'Scotland', url: 'https://bectu.org.uk/bectu-vision/bectu-vision-screen-sustainability/', text: 'Helps Scottish film and TV crews source, sell and share materials between productions.' },

  { name: 'PropUp Project CIC', type: 'Clearance and salvage', area: 'Brixton, London', url: 'https://wearealbert.org/supplier/propup-project-cic/', text: 'Community interest company clearing TV and film props. Recycles and repurposes them.' },
  { name: 'Scenery Salvage', type: 'Clearance and salvage', area: 'Buckinghamshire', url: 'https://theatregreenbook.com/sustainableproductions-toolkit/reuse-and-recycling/', text: 'Dismantles sets for reuse and stores parts, materials and props in a warehouse.' },
  { name: 'Green Clover', type: 'Clearance and salvage', area: 'Hertfordshire and Berkshire', url: 'https://www.theatredesign.org.uk/?p=5629', text: 'Set recycling company. Sells used materials and hires out props.' },
  { name: 'Drèsd', type: 'Clearance and salvage', area: 'Wales', url: 'https://filmandfurniture.com/?p=2121', text: 'Dismantles film and TV sets for reuse and repurposes sets, furniture and props.' },
  { name: 'Re-Set Scenery', type: 'Clearance and salvage', area: 'Glasgow', url: 'https://resetscenery.myturn.com', text: 'Not-for-profit clearance service for unwanted scenery, props and furniture. Breaks materials down for reuse, then hires or sells them on.' },

  { name: 'National Theatre Costume and Props Hire', type: 'Storage and hire', area: 'Bermondsey, London', url: 'https://www.nationaltheatre.org.uk/your-visit/costume-and-props-hire/', text: 'Hires costumes, furniture, props and armour to film and TV, theatre, schools, photographers and events.' },
  { name: 'Set-A-Side Storage', type: 'Storage and hire', area: 'Near Oxford', url: 'https://www.theknowledgeonline.com/search/Scenery_Storage', text: 'Secure storage for TV, film and theatre sets and props. Also listed as a set recycling option.' },
  { name: 'Rocket Storage Services', type: 'Storage and hire', url: 'https://www.thestage.co.uk/promoted-content/rocket-storage-services-sustainable-solutions-for-unneeded-sets', text: 'Aims to reuse or recycle theatre scenery at the end of its life so that nothing goes to landfill.' },
  { name: 'Setaway', type: 'Storage and hire', url: 'https://www.thestage.co.uk/directory/setaway-set-storage-and-transport', text: 'Storage and transport of sets for theatre and event productions, through to end-of-life recycling.' },

  { name: 'Work and Play Scrapstore', type: 'Scrapstore', area: 'Tooting, London', url: 'https://fis.wandsworth.gov.uk/all-services/GX-work-and-play-scrapstore/', text: 'Sells clean, safe business waste on for art, creative and play use. Annual membership. Runs workshops.' },
  { name: "Children's Scrapstore", type: 'Scrapstore', area: 'Bristol', url: 'https://www.artworkersguild.org/blog/children-s-scrapstore-by-bro-joanna-migdal/', text: 'Reuse charity that helps businesses keep reusable waste out of landfill and incineration. Annual subscription for members.' },
  { name: 'Scrap Creative Reuse', type: 'Scrapstore', area: 'Leeds', url: 'https://www.eventbrite.co.uk/o/69328072043', text: 'Social enterprise reusing business waste as materials for art and play. The mill shop is open to everyone.' },

  { name: 'Reuseful UK', type: 'Network', area: 'UK and Ireland', url: 'https://nurseryworld.co.uk/features/article/nursery-equipment-scrap-stores-waste-not', text: 'Volunteer-led network of 90+ scrapstores and creative reuse centres. A way to find one near you.' },
  { name: 'Reuse Network', type: 'Network', area: 'UK', url: 'https://reuse-network.org.uk', text: 'National network of reuse charities. Members include scrapstores.' },

  { name: 'Freecycle', type: 'General exchange', area: 'UK-wide', url: 'https://freecycle.org', text: 'Free local groups where people give away and ask for things. The original, started in the USA.' },
  { name: 'Freegle', type: 'General exchange', area: 'UK-wide', url: 'https://ilovefreegle.org', text: 'UK charity running volunteer-led local groups to give and ask for things for free. Has an app.' },
  { name: 'Trash Nothing', type: 'General exchange', area: 'UK-wide', url: 'https://trashnothing.com', text: 'Site and app to browse and post to many local Freecycle and Freegle groups in one place.' },
  { name: 'Olio', type: 'General exchange', area: 'UK-wide', url: 'https://olioex.com', text: 'App for giving away food and other things to people nearby.' },

  { name: 'Traid', type: 'Textiles', area: 'London', url: 'https://traid.org.uk', text: 'Free collection of unwanted textiles from your door.' },

  { name: 'ReLondon', type: 'Support', area: 'London', url: 'https://relondon.gov.uk', text: 'Partnership of the Mayor and London boroughs for the circular economy. Business support, grants and a matchmaking service.' },
  { name: 'BAFTA albert', type: 'Support', area: 'UK', url: 'https://wearealbert.org', text: 'Screen industry body for environmental sustainability. Sets production requirements and certification, and lists supplier companies.' },
  { name: 'Picture Zero', type: 'Support', area: 'Bristol', url: 'https://broadcastnow.co.uk/tech/bottle-yard-and-picture-zero-recycle-wolf-hall-set/5199448.article', text: 'Film and TV sustainability consultancy. Handled the recycling of the Wolf Hall: The Mirror and the Light scenery.' },
];
