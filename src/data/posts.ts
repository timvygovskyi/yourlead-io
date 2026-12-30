// Blog posts for /blog. Plain data so posts can be added without touching the page code.
// Each section is an optional h2, paragraphs, and an optional bullet list.

export type PostSection = { heading?: string; paragraphs?: string[]; list?: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO, YYYY-MM-DD
  readMins: number;
  sections: PostSection[];
};

export const POSTS: Post[] = [
  {
    slug: 'video-cost-for-contractors-halton',
    title: 'How much does a marketing video cost for a contractor in Halton?',
    description:
      'What roofers, landscapers, HVAC and renovation companies in Milton, Oakville, Burlington and Mississauga can expect to pay for job-site video and reels, and what you get at each price.',
    date: '2026-12-30',
    readMins: 5,
    sections: [
      {
        paragraphs: [
          'If you run a roofing, landscaping, HVAC or renovation company in Halton, you have probably been quoted anything from a few hundred dollars to tens of thousands for “a video”. The range is that wide because the word covers very different jobs.',
          'Here is what the main options look like for a local trade, what each one gets you, and how to pick.',
        ],
      },
      {
        heading: 'The three ways trades usually buy video',
        list: [
          'A freelancer for one shoot: usually the cheapest option. You get footage and an edit, but you plan the shoot, write the message and post it yourself.',
          'A one-off brand video from a production company: Toronto-area studios commonly start around $1,500 per project and go well past $10,000 for a polished brand film with a crew.',
          'A monthly content package: an agency films regularly, turns it into reels and posts it. Toronto-area packages we looked at in December 2026 run from about $3,000 to $5,000 or more per month, often with a 3-month minimum.',
        ],
      },
      {
        heading: 'What actually changes the price',
        list: [
          'Shoot time: a half day on one job site costs far less than a full day across several sites.',
          'Number of finished pieces: one long video versus 10 to 20 short reels cut for Instagram and Facebook.',
          'Planning: whether someone writes the hooks and the offer, or just points a camera at the work.',
          'Ads and posting: some packages stop at the files; others post for you and run Meta lead ads.',
          'Drone and extras: aerial shots for roofing and large landscape jobs add time and gear.',
        ],
      },
      {
        heading: 'What a trade really needs',
        paragraphs: [
          'Most homeowners pick a contractor after seeing the work and the people. A 60 to 90 second video of your crew on a real job, plus a handful of short reels, covers your website, your Google profile and your social pages for months.',
          'If you want the phone to ring from it, the reels also need to run as ads to homeowners in your service area. That is where a one-off shoot and a monthly package differ most.',
        ],
      },
      {
        heading: 'Our prices, for comparison',
        list: [
          'Signature Shoot, $1,800 + HST: one half-day shoot on your job site, a 60 to 90 second brand video and 4 reels, with 2 rounds of changes.',
          'Lead Engine, $3,000/month + HST: one shoot a month, 12 reels, posting on Instagram and Facebook, and Meta lead ads run for you (ad spend separate), 3-month minimum.',
          'Founding clients: the first 3 trades this winter get 30% off in return for a short testimonial.',
        ],
      },
      {
        heading: 'How to choose',
        paragraphs: [
          'If you have never had video, start with one shoot and see what your customers respond to. If you already know you want a steady flow of estimate requests, a monthly package with ads makes more sense than buying shoots one at a time.',
          'Whatever you pick, ask for a sample script or idea before you sign. Anyone who understands trades should be able to tell you what they would film on your job site and why.',
        ],
      },
    ],
  },
  {
    slug: 'video-ideas-for-trades',
    title: '7 video ideas for trades that turn into estimate requests',
    description:
      'Simple job-site video ideas for roofers, landscapers, HVAC and renovation companies that build trust with homeowners and bring in quote requests.',
    date: '2026-12-30',
    readMins: 4,
    sections: [
      {
        paragraphs: [
          'You don’t need a big production to get results from video. Homeowners want to see real work, real people and a clear next step. These seven ideas work for almost any trade and can all come out of one half-day shoot.',
        ],
      },
      {
        heading: '1. Before and after, in 15 seconds',
        paragraphs: [
          'Start on the problem (the worn roof, the cracked patio, the old furnace) and cut to the finished job. It is the easiest video to understand and the one people share most.',
        ],
      },
      {
        heading: '2. Meet the crew',
        paragraphs: [
          'A few seconds of each person on site, with their name and what they do. People let a crew into their home. Showing who they are removes a big part of the worry.',
        ],
      },
      {
        heading: '3. A time-lapse of one job',
        paragraphs: [
          'Set a camera on a tripod for the day and compress it into 20 seconds. It shows the size of the work and how tidy your team is.',
        ],
      },
      {
        heading: '4. Answer the question you hear every week',
        paragraphs: [
          'How long does a roof replacement take? Do I need a permit for a deck? Should I repair or replace my furnace? Film the owner answering it on site in under 30 seconds. These videos also help your Google profile and website.',
        ],
      },
      {
        heading: '5. The detail most people skip',
        paragraphs: [
          'Show the step that separates good work from cheap work: the underlayment, the base under the pavers, the clean duct connections. It explains your price without arguing about it.',
        ],
      },
      {
        heading: '6. A customer’s reaction',
        paragraphs: [
          'Ask a happy customer to say one sentence on camera when the job is done. A short real reaction beats any written review.',
        ],
      },
      {
        heading: '7. The seasonal reminder',
        paragraphs: [
          'Spring roof checks, fall furnace tune-ups, booking patios before summer. A short reel with a clear offer and a date gives people a reason to call now instead of later.',
        ],
      },
      {
        heading: 'Turning views into calls',
        paragraphs: [
          'Each of these works best with a clear call to action at the end, like “Book a free estimate in Milton or Oakville”, and when the strongest ones run as Meta ads to homeowners near you.',
          'If you would like a sample script for your own business, send a note through the form on our video page and I will write one for you at no cost.',
        ],
      },
    ],
  },
  {
    slug: 'meta-lead-ads-for-home-services-ontario',
    title: 'Do Facebook and Instagram lead ads work for home service businesses in Ontario?',
    description:
      'How Meta lead ads work for roofers, HVAC, landscaping and renovation companies in Halton and Mississauga, what makes them bring real estimates, and the mistakes that waste budget.',
    date: '2026-12-30',
    readMins: 5,
    sections: [
      {
        paragraphs: [
          'Meta lead ads let a homeowner ask for a quote without leaving Facebook or Instagram. They tap the ad, their name and phone number are filled in, they answer two or three questions, and you get the lead.',
          'They can work very well for trades. They can also fill your phone with people who don’t remember filling anything in. The difference comes down to a few choices.',
        ],
      },
      {
        heading: 'What makes them work',
        list: [
          'Real video of your work: job-site footage gets more attention than stock photos, and it pre-sells your crew before the first call.',
          'A tight service area: target the towns you actually serve, like Milton, Oakville, Burlington or Mississauga, instead of all of Ontario.',
          'Qualifying questions: ask about the type of job, timing and whether they own the home. Fewer leads, much better ones.',
          'A specific offer: “Free roof inspection this month in Halton” beats “Contact us for a quote”.',
          'Fast follow-up: call or text within minutes. A lead that waits a day has often booked someone else.',
        ],
      },
      {
        heading: 'The mistakes that waste budget',
        list: [
          'Running five ad sets on a small budget, so none of them gets enough data to improve.',
          'Using the same photo ad for months until people stop noticing it.',
          'No tracking, so you can’t tell which ads bring jobs and which bring tire-kickers.',
          'Sending every lead to a generic contact inbox nobody checks after hours.',
        ],
      },
      {
        heading: 'What to expect on cost',
        paragraphs: [
          'Your cost per lead depends on your trade, the season, your offer and how good the video is, so any single number online should be taken with care. The fair way to judge lead ads is cost per booked estimate and per closed job, not cost per form.',
          'For most local trades, a modest monthly budget with one or two strong video ads is enough to learn what works before spending more.',
        ],
      },
      {
        heading: 'Where we fit',
        paragraphs: [
          'Our Lead Engine package films your crew each month, turns it into 12 reels, posts them and runs the Meta lead ads for you, with a simple monthly report. Ad spend is paid directly to Meta, so you always see what goes where.',
          'If you would rather start small, a single shoot gives you the video you need to test ads yourself.',
        ],
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
