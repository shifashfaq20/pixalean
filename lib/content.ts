// // ---------------------------------------------------------------------------
// // All site copy and data in one place. Edit here; components read from it.
// // Write for a first-time visitor: say plainly what we do and what they get.
// // ---------------------------------------------------------------------------

// export const site = {
//   name: 'pixalean',
//   url: 'https://pixalean.com',
//   email: 'pixalean@gmail.com',
//   phone: '+92 3104958134',
//   phoneHref: 'tel:+923104858134',
//   description:
//     'pixalean is a creative and digital agency in Pakistan: photoshoots, styling, PR and media coverage, celebrity and influencer marketing, websites, Google ranking and social media ads.',
//   socials: [
//     // { label: 'Instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/explore/search/keyword/?q=pixalean' },
//         { label: 'Instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/pixalean/' },
//     { label: 'LinkedIn', href: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/search/results/all/?keywords=pixalean' },
//     { label: 'Facebook', href: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/search/top?q=pixalean' },
//   ],
// };

// export const navLinks = [
//   { label: 'Home', href: '/#home' },
//   { label: 'Work', href: '/#work' },
//   { label: 'Services', href: '/#services' },
//   { label: 'About', href: '/#about' },
//   { label: 'Insights', href: '/#insights' },
//   { label: 'Contact', href: '/#contact' },
// ];

// // ---------------------------------------------------------------------------
// // Opening animation: a model walks across the hero and reveals the headline.
// // Drop a transparent video of a model walking IN PLACE (side view, facing left)
// // into public/intro/ as walk.webm (VP9 + alpha) and/or walk.mov (HEVC + alpha,
// // for Safari) and it is used automatically. Until then an illustrated
// // silhouette walks instead.
// // ---------------------------------------------------------------------------
// export const intro = {
//   /** false = the walk plays every time someone opens the site; true = once per browser session */
//   oncePerSession: false,
//   /** walking speed in screen-heights per second; tune to match your video */
//   speed: 0.55,
// };

// // ---------------------------------------------------------------------------
// // Services
// // ---------------------------------------------------------------------------
// export type ServiceKind = 'pr' | 'photo' | 'styling' | 'influencer' | 'web' | 'seo' | 'ai' | 'ads' | 'meta';

// // Platforms shown on services ("Where it runs"). Official logos are used when
// // you add them to public/platforms/ (instagram.svg, facebook.svg, tiktok.svg,
// // youtube.svg, google.svg), downloaded from each platform's brand resources page.
// // Until then the platform name is shown.
// export type Platform = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'google';
// export const platformNames: Record<Platform, string> = {
//   instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', google: 'Google',
// };
// export type Tone = 'white' | 'beige' | 'lilac' | 'navy';

// export interface Feature { title: string; text: string }
// export interface Service {
//   num: string;
//   slug: string;
//   kind: ServiceKind;
//   name: string;
//   short: string;
//   description: string;
//   /** "What you get" */
//   features: Feature[];
//   /** "What you receive" */
//   deliverables: string[];
//   tone: Tone;
//   /** where this service runs, shown with official logos */
//   platforms?: Platform[];
// }

// export const services: Service[] = [
//   {
//     num: '01', slug: 'photoshoots-video', kind: 'photo', name: 'Photoshoots & Video', tone: 'white', platforms: ['instagram', 'tiktok', 'youtube'],
//     short: 'Professional photos and videos for your brand.',
//     description: 'Fashion, product and lifestyle shoots planned from start to finish: models, location, styling, photographer and editing.',
//     features: [
//       { title: 'Fashion and lookbook shoots', text: 'Your collection photographed on models, for your website, catalogue and social media.' },
//       { title: 'Product photography', text: 'Clean, sharp photos of your products for your online store and ads.' },
//       { title: 'Reels and short videos', text: 'Short videos made for Instagram, TikTok and ads.' },
//       { title: 'Everything arranged for you', text: 'Models, location, hair, makeup and photographer, all booked by us.' },
//     ],
//     deliverables: ['Edited high-resolution photos', 'Reels and short videos', 'Sizes for every social platform', 'Behind-the-scenes clips'],
//   },
//   {
//     num: '02', slug: 'pr-media-coverage', kind: 'pr', name: 'PR & Media Coverage', tone: 'beige',
//     short: 'Get your brand talked about in the press and online.',
//     description: 'We write your story, send it to journalists, magazines and popular pages, and follow up until your brand gets featured.',
//     features: [
//       { title: 'Your brand story, written for you', text: 'Clear, ready-to-share text about who you are and what makes you different.' },
//       { title: 'News sent to the media', text: 'We write about your launch and send it to journalists, magazines and news sites.' },
//       { title: 'Features and mentions', text: 'We pitch your brand for articles, interviews and social media features.' },
//       { title: 'Launch and event support', text: 'We plan launches and events so everything goes live at the right moment.' },
//     ],
//     deliverables: ['Your brand story and key messages', 'Press release', 'List of media we contacted', 'Report of all coverage you received'],
//   },
//   {
//     num: '03', slug: 'influencer-celebrity-marketing', kind: 'influencer', name: 'Influencer & Celebrity Marketing', tone: 'lilac', platforms: ['instagram', 'tiktok', 'youtube'],
//     short: 'Actresses and influencers promoting your brand.',
//     description: 'We connect your brand with actresses, models and influencers, handle the deal, and make sure the content goes live on time.',
//     features: [
//       { title: 'The right faces for your brand', text: 'We suggest actresses and influencers whose followers match your customers.' },
//       { title: 'Deals handled for you', text: 'We agree the fee, the posts and the dates, so you don\u2019t have to.' },
//       { title: 'Content that feels real', text: 'Shoots, reels and stories that look natural, not like a forced ad.' },
//       { title: 'Results you can see', text: 'We share reach, views and engagement after every campaign.' },
//     ],
//     deliverables: ['Shortlist of actresses and influencers', 'Campaign plan and dates', 'Posted content', 'Campaign results report'],
//   },
//   {
//     num: '04', slug: 'styling-creative-direction', kind: 'styling', name: 'Styling & Creative Direction', tone: 'navy',
//     short: 'We decide how every photo and video should look.',
//     description: 'We plan the look of your shoot or campaign: outfits, colours, sets and props, so everything matches your brand.',
//     features: [
//       { title: 'Outfit styling', text: 'We choose and style outfits for models and celebrities.' },
//       { title: 'Moodboards', text: 'A visual plan you approve before the shoot, so there are no surprises.' },
//       { title: 'Sets and props', text: 'Backgrounds, props and lighting that fit your brand.' },
//       { title: 'Direction on shoot day', text: 'We guide the models and the team on set.' },
//     ],
//     deliverables: ['Moodboard', 'Outfit and prop list', 'Shoot plan', 'On-set direction'],
//   },
//   {
//     num: '05', slug: 'website-design-development', kind: 'web', name: 'Websites & Online Stores', tone: 'white',
//     short: 'Websites that look great and bring in customers.',
//     description: 'We design and build fast, mobile-friendly websites and online stores that make it easy for customers to contact you or buy.',
//     features: [
//       { title: 'Business websites', text: 'A professional site that explains what you do and gets people to contact you.' },
//       { title: 'Online stores', text: 'Sell your products online with easy checkout and payments.' },
//       { title: 'Landing pages', text: 'Single pages for launches, offers and ad campaigns.' },
//       { title: 'Motion and 3D', text: 'Eye-catching animation that keeps people on your site, without slowing it down.' },
//     ],
//     deliverables: ['Website design', 'Mobile-friendly website', 'Store or contact form setup', 'Google setup'],
//   },
//   {
//     num: '06', slug: 'seo-google-ranking', kind: 'seo', name: 'SEO (Google Ranking)', tone: 'beige', platforms: ['google'],
//     short: 'Help customers find you on Google.',
//     description: 'We improve your website so it shows up higher on Google when people search for what you sell.',
//     features: [
//       { title: 'Website health check', text: 'We find and fix the problems that stop Google from showing your site.' },
//       { title: 'Content that ranks', text: 'Pages and articles written around what your customers search for.' },
//       { title: 'Google Maps listing', text: 'Get found by people near you.' },
//       { title: 'Monthly progress report', text: 'See where you rank and what we did each month.' },
//     ],
//     deliverables: ['Website check-up', 'Keyword plan', 'Page improvements', 'Monthly report'],
//   },
//   {
//     num: '07', slug: 'social-media-ads', kind: 'meta', name: 'Facebook & Instagram Ads', tone: 'lilac', platforms: ['facebook', 'instagram'],
//     short: 'Grow sales on Facebook and Instagram.',
//     description: 'We create and manage Facebook and Instagram ad campaigns, from the first ad to the final sale.',
//     features: [
//       { title: 'Campaign setup', text: 'Your ad account, tracking and audiences set up properly.' },
//       { title: 'Reels and story ads', text: 'Ads designed for how people actually use Instagram.' },
//       { title: 'Reach people again', text: 'Show ads to people who visited your page or added to cart.' },
//       { title: 'Clear results', text: 'Know how many people saw, clicked and bought.' },
//     ],
//     deliverables: ['Ad account and tracking setup', 'Ad designs', 'Audience setup', 'Weekly results'],
//   },
//   {
//     num: '08', slug: 'online-advertising', kind: 'ads', name: 'Google & YouTube Ads', tone: 'navy', platforms: ['google', 'youtube'],
//     short: 'Ads that bring visitors, leads and sales.',
//     description: 'We plan, create and run paid ads on Google and YouTube, and report the results clearly every week.',
//     features: [
//       { title: 'Ad plan and budget', text: 'We plan where to advertise and how much to spend.' },
//       { title: 'Ad design', text: 'Images and videos made to get noticed.' },
//       { title: 'The right audience', text: 'Show your ads to the people most likely to buy.' },
//       { title: 'Weekly improvements', text: 'We keep improving the ads to get more from the same budget.' },
//     ],
//     deliverables: ['Ad plan', 'Ad designs', 'Campaign setup', 'Results report'],
//   },
//   {
//     num: '09', slug: 'ai-tools-automation', kind: 'ai', name: 'AI Tools & Automation', tone: 'white',
//     short: 'Save hours every week with smart tools.',
//     description: 'We set up AI tools that answer customer questions, help create content faster and handle repetitive work.',
//     features: [
//       { title: 'Customer reply assistant', text: 'Answers common customer questions on your website, day and night.' },
//       { title: 'Faster content', text: 'Captions, product descriptions and posts drafted in minutes, checked by our team.' },
//       { title: 'Automated tasks', text: 'Orders, bookings and follow-ups handled automatically.' },
//       { title: 'Custom tools', text: 'Small tools built around how your team works.' },
//     ],
//     deliverables: ['Review of your current work', 'Tool setup', 'Team training', 'Ongoing support'],
//   },
// ];
// export const serviceNames = services.map((s) => s.name);

// // ---------------------------------------------------------------------------
// // "From moodboard to media coverage": the shoot offer, shown right after the hero
// // Photos: public/production/01.jpg … 06.jpg (jpg, png or webp)
// // ---------------------------------------------------------------------------
// export const shootOffer = {
//   title: ['From moodboard', 'to media coverage.'],
//   lede: 'We plan your shoot, style it, photograph it and get it seen in the media and on the right social pages, all with one team.',
//   steps: [
//     { title: 'Moodboard', text: 'We plan the look, the models and the location with you.' },
//     { title: 'Shoot day', text: 'Photographer, stylist, hair and makeup, all on set.' },
//     { title: 'Editing', text: 'Retouched photos and short videos, ready to post.' },
//     { title: 'Media coverage', text: 'We send your story to magazines, pages and influencers.' },
//   ],
//   frames: [
//     { file: '01', title: 'Fashion campaign', details: ['Lookbook', 'Campaign photos', 'Social posts'] },
//     { file: '02', title: 'Celebrity shoot', details: ['Talent booking', 'Styling', 'Press release'] },
//     { file: '03', title: 'Product shoot', details: ['Store photos', 'Detail shots', 'Ad images'] },
//     { file: '04', title: 'Behind the scenes', details: ['BTS video', 'Stories', 'Reels'] },
//     { file: '05', title: 'Styling', details: ['Outfits', 'Props', 'Moodboard'] },
//     { file: '06', title: 'Reels and video', details: ['Short videos', 'Ads', 'TikTok'] },
//   ],
// };

// // ---------------------------------------------------------------------------
// // Talent portfolio: actresses and influencers you have worked with.
// // For each one, create a folder public/work/<slug>/ containing cover.jpg plus
// // the work photos (01.jpg, 02.jpg … any names, sorted alphabetically).
// // A folder that is not listed below still appears automatically, named after
// // the folder (e.g. public/work/sajal-aly → "Sajal Aly").
// // ---------------------------------------------------------------------------
// export type TalentRole = 'Celebrity' | 'Model' | 'Influencer' | 'Actress';
// export interface TalentEntry {
//   slug: string;
//   name: string;
//   role: TalentRole;
//   /** one line about the work, shown on the card, e.g. "Eid campaign shoot" */
//   work?: string;
//   /** follower count in millions, e.g. 18.5 (used for the reach total); leave null if unsure */
//   followersM?: number | null;
//   // ---- Details shown on their gallery page (all optional) ----
//   /** a few sentences about the project */
//   about?: string;
//   /** campaign or project name */
//   campaign?: string;
//   /** the brand the work was for */
//   brand?: string;
//   /** e.g. "2025" */
//   year?: string;
//   /** what pixalean did, e.g. ['Photoshoot', 'Styling', 'Reels'] */
//   didWhat?: string[];
//   /** link to the post or profile */
//   link?: string;
//   /** captions for single photos, by file name: { '01.jpg': 'Eid lookbook, look 1' } */
//   captions?: Record<string, string>;
//   /** true = a stand-in slot waiting for real details; left out of the name strip and the reach count */
//   placeholder?: boolean;
// }
// export const talentEntries: TalentEntry[] = [
//   // Celebrities
//   { slug: 'hina-afridi', name: 'Hina Afridi', role: 'Celebrity', followersM: null },
//   { slug: 'dananeer-mobeen', name: 'Dananeer Mobeen', role: 'Celebrity', followersM: null },
//   { slug: 'laiba-khan', name: 'Laiba Khan', role: 'Celebrity', followersM: null },
//   // Models
//   { slug: 'iqra-kainat', name: 'Iqra Kainat', role: 'Model', followersM: null },
//   { slug: 'aroha', name: 'Aroha', role: 'Model', followersM: null },
//   { slug: 'tasha-tales', name: 'Tasha Tales', role: 'Model', followersM: null },
//   // Influencers
//   { slug: 'jannat-mirza', name: 'Jannat Mirza', role: 'Influencer', followersM: null },
//   { slug: 'umara-kashaf', name: 'Umara & Kashaf', role: 'Influencer', followersM: null },
//   { slug: 'rafya-minhas', name: 'Rafya Minhas', role: 'Influencer', followersM: null },
//   { slug: 'waliya-najib', name: 'Waliya Najib', role: 'Influencer', followersM: null },
//   { slug: 'aiman-zaman', name: 'Aiman Zaman', role: 'Influencer', followersM: null },
//   { slug: 'zenab-raza', name: 'Zenab Raza', role: 'Influencer', followersM: null },
//   { slug: 'aden-rehan', name: 'Aden Rehan', role: 'Influencer', followersM: null },
//   // Named earlier, photos still to come
//   { slug: 'hania-aamir', name: 'Hania Aamir', role: 'Celebrity', followersM: null },
  
//   { slug: 'yumna-zaidi', name: 'Yumna Zaidi', role: 'Celebrity', followersM: null },
  
  
//   // Stand-in slots: replace public/work/influencer-N/cover.jpg, add 01.jpg … and change the name here
//   { slug: 'Maria-Malik', name: 'Maria Malik', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Iman-amjad', name: 'Iman Amjad', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Manal-Saleem', name: 'Manal Saleem', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Maryam-Noor', name: 'Maryam Noor', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Mehwish-Amir', name: 'Mehwish Amir', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Ryan-Hikmat', name: 'Ryan-Hikmat', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Seemal-Ghurki', name: 'Seemal-Ghurki', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Esra-Abdullah', name: 'Esra-Abdullah', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Areej-Fatima', name: 'Areej-Fatima', role: 'Influencer', followersM: null, placeholder: true },
//   { slug: 'Blues-n-Cloose', name: 'BluesnCloose', role: 'Influencer', followersM: null, placeholder: true },
//   // Add more like this, with as many details as you like (they appear on their page):
//   // {
//   //   slug: 'first-last', name: 'First Last', role: 'Celebrity', work: 'Eid campaign shoot', followersM: 5.2,
//   //   campaign: 'Eid Edit', brand: 'Brand name', year: '2025',
//   //   didWhat: ['Photoshoot', 'Styling', 'Reels', 'PR'],
//   //   about: 'Two-day shoot for the Eid collection: lookbook, reels and a launch post.',
//   //   link: 'https://www.instagram.com/p/...',
//   //   captions: { '01.jpg': 'Look 1, ivory chiffon', '02.jpg': 'Behind the scenes' },
//   // },
// ];

// // ---------------------------------------------------------------------------
// // Brands you have worked with, shown in the moving strip.
// // Each shows as its name until you add its logo to public/brands/, named after
// // the brand (e.g. public/brands/khaadi.svg or rang-rasiya.png); then the logo
// // replaces the name automatically. Logos for brands not listed here are added too.
// // ---------------------------------------------------------------------------
// export const brandNames: string[] = [
//   'Faiza Faisal',
//   'Ittehad Textile',
//   'Khas Stores',
//   'Zeenat Pret',
//   'Xenia Formals',
//   'Sardinia',
//   'Rang Rasiya',
//   'Raaya Pakistan',
//   'Zuria Dor',
//   'Emir Menswear',
//   'Orior Skin',
//   'Kinaari',
//   'Eco Thread',
//   'Hania Jibran',
//   'Organic Promise',
// ];

// // ---------------------------------------------------------------------------
// // Reach numbers. Only fill in figures you can stand behind.
// // value: a number (e.g. 25 with suffix 'M+') or null.
// // auto: counted from your brands and faces when value is null.
// // A stat without a number is simply not shown.
// // ---------------------------------------------------------------------------
// export type ReachAuto = 'talents' | 'brands' | 'followers';
// export const reach: { heading: string; lede: string; stats: { value: number | null; suffix: string; label: string; auto?: ReachAuto }[] } = {
//   heading: 'Our reach',
//   lede: 'The combined audience of the actresses, influencers and brands we work with.',
//   stats: [
//     { value: null, suffix: 'M+', label: 'Followers across our talent', auto: 'followers' },
//     { value: null, suffix: 'M+', label: 'Views on campaign content' },
//     { value: null, suffix: '+', label: 'Brands we have worked with', auto: 'brands' },
//     { value: null, suffix: '', label: 'Celebrities, models and influencers', auto: 'talents' },
//   ],
// };

// // ---------------------------------------------------------------------------
// // Other sections
// // ---------------------------------------------------------------------------
// export const aboutCaps = [
//   { title: 'Get seen', text: 'Photoshoots, styling and video that make your brand look its best.', tone: 'pink' },
//   { title: 'Get talked about', text: 'PR, media coverage, and campaigns with actresses and influencers.', tone: 'lilac' },
//   { title: 'Get customers', text: 'Websites, Google ranking and social media ads that bring in sales.', tone: 'blue' },
// ] as const;

// export const labItems = [
//   { key: 'web', title: 'Websites', short: 'Fast, mobile-friendly sites that bring enquiries.', detail: 'Business websites and online stores, designed and built by us.' },
//   { key: 'seo', title: 'Google ranking', short: 'Be found when people search.', detail: 'We improve your site so it shows up higher on Google.' },
//   { key: 'ai', title: 'AI tools', short: 'Save hours every week.', detail: 'Assistants and automations that handle repetitive work.' },
//   { key: 'ads', title: 'Google & YouTube ads', short: 'Ads that bring real customers.', detail: 'Planned, designed and improved every week, with clear results.' },
//   { key: 'meta', title: 'Facebook & Instagram', short: 'Reach the right people on social.', detail: 'Campaigns, retargeting and reporting, managed for you.' },
// ] as const;

// export const processSteps = [
//   { num: '01', title: 'We talk', text: 'Tell us about your brand, your customers and what you want to achieve.',
//     points: ['Free first call', 'Your goals', 'Budget and timeline'], tone: 'lilac', icon: 'chat' },
//   { num: '02', title: 'We plan', text: 'You get a clear plan, a moodboard and the price before any work starts.',
//     points: ['Moodboard and ideas', 'Clear price', 'Dates you approve'], tone: 'beige', icon: 'plan' },
//   { num: '03', title: 'We create', text: 'Shoots, videos, websites, ads and PR, made by our team.',
//     points: ['Shoot day', 'Editing and design', 'Your feedback included'], tone: 'pink', icon: 'create' },
//   { num: '04', title: 'We launch and report', text: 'Your campaign goes live and we show you the results.',
//     points: ['Content goes live', 'Media and influencer posts', 'Results report'], tone: 'blue', icon: 'chart' },
// ] as const;

// export const commitments = [
//   { title: 'Real results only', text: 'We report what we can prove, and show you how it was measured.',
//     more: 'No made-up numbers. If something is an estimate, we say so.' },
//   { title: 'One team, start to finish', text: 'Shoot, PR, influencers and ads planned together.',
//     more: 'The people who plan your shoot also plan where it will be posted and promoted, so nothing gets lost.' },
//   { title: 'Clear communication', text: 'You always know what is happening and what comes next.',
//     more: 'One contact person, a shared timeline and simple updates at every step.' },
// ];

// export interface Article { slug: string; tag: string; title: string; excerpt: string; tone: Tone | 'pink' | 'blue'; body: string[] }
// export const articles: Article[] = [
//   { slug: 'website-motion', tag: 'Websites', tone: 'blue',
//     title: 'Why your website should move, but not too much',
//     excerpt: 'Motion is the fastest way to show personality online. Here is how to use it without getting in the way.',
//     body: [
//       'Motion is the fastest way to show personality online. A headline that slides into place or a product that turns as you scroll tells visitors who you are before they read a word.',
//       'The trap is treating every element as a chance to animate. When everything moves, nothing stands out, pages feel slow, and people who are sensitive to motion leave. Good motion has a job: guiding the eye, explaining a change, or rewarding a click.',
//       'Our rule of thumb: one signature moment per section, quick feedback on every interaction, and a calm version for visitors who ask their device for reduced motion.',
//     ] },
//   { slug: 'meta-ads-that-dont-look-like-ads', tag: 'Instagram ads', tone: 'pink',
//     title: "Instagram ads that don't look like ads",
//     excerpt: 'People scroll past anything that looks like a banner. The ads that work look like the posts around them.',
//     body: [
//       'People scroll past anything that looks like a banner. The ads that work on Instagram and Facebook usually look like the posts around them: a real person, a real product, a reason to keep watching for three more seconds.',
//       "That's why we plan ads and shoots together. One shoot day can give you campaign photos, short videos for reels and stories, and the different versions you need to see which one works best.",
//       "Then the numbers decide. We keep what earns attention, stop what doesn't, and show ads again to people who already showed interest.",
//     ] },
//   { slug: 'seo-for-brands-that-care-how-they-look', tag: 'Google ranking', tone: 'lilac',
//     title: 'Getting found on Google without an ugly website',
//     excerpt: 'Good design and good Google ranking work together when they are planned from the start.',
//     body: [
//       "A beautiful site that nobody finds is a portfolio piece, not a business tool. The good news is that design and Google ranking rarely conflict when they're planned together.",
//       'Keep important words in real text instead of images, give every page one clear purpose and heading, compress your images, and make sure the site loads fast on a phone.',
//       "After that, content does the heavy lifting: answering the questions your customers already type into Google, in your brand's voice.",
//     ] },
// ];




// ---------------------------------------------------------------------------
// All site copy and data in one place. Edit here; components read from it.
// Write for a first-time visitor: say plainly what we do and what they get.
// ---------------------------------------------------------------------------

export const site = {
  name: 'pixalean',
  url: 'https://pixalean.com',
  email: 'pixalean@gmail.com',
  phone: '03104858134',
  phoneHref: 'tel:+923104858134',
  description:
    'pixalean is a creative and digital agency in Pakistan: photoshoots, styling, PR and media coverage, celebrity and influencer marketing, websites, and Meta and TikTok ads.',
  socials: [
    { label: 'Instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/pixalean/' },
    { label: 'LinkedIn', href: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/search/results/all/?keywords=pixalean' },
    { label: 'Facebook', href: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/search/top?q=pixalean' },
  ],
};

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact', href: '/#contact' },
];

// ---------------------------------------------------------------------------
// Opening animation: a model walks across the hero and reveals the headline.
// Drop a transparent video of a model walking IN PLACE (side view, facing left)
// into public/intro/ as walk.webm (VP9 + alpha) and/or walk.mov (HEVC + alpha,
// for Safari) and it is used automatically. Until then an illustrated
// silhouette walks instead.
// ---------------------------------------------------------------------------
export const intro = {
  /** false = the walk plays every time someone opens the site; true = once per browser session */
  oncePerSession: false,
  /** walking speed in screen-heights per second; tune to match your video */
  speed: 0.55,
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export type ServiceKind = 'pr' | 'photo' | 'styling' | 'influencer' | 'web' | 'seo' | 'ai' | 'ads' | 'meta';

// Platforms shown on services ("Where it runs"). Official logos are used when
// you add them to public/platforms/ (instagram.svg, facebook.svg, tiktok.svg,
// youtube.svg, google.svg), downloaded from each platform's brand resources page.
// Until then the platform name is shown.
export type Platform = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'google';
export const platformNames: Record<Platform, string> = {
  instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', google: 'Google',
};
export type Tone = 'white' | 'beige' | 'lilac' | 'navy';

export interface Feature { title: string; text: string }
export interface Service {
  num: string;
  slug: string;
  kind: ServiceKind;
  name: string;
  short: string;
  description: string;
  /** "What you get" */
  features: Feature[];
  /** "What you receive" */
  deliverables: string[];
  tone: Tone;
  /** where this service runs, shown with official logos */
  platforms?: Platform[];
}

export const services: Service[] = [
  {
    num: '01', slug: 'photoshoots-video', kind: 'photo', name: 'Photoshoots & Video', tone: 'white', platforms: ['instagram', 'tiktok', 'youtube'],
    short: 'Professional photos and videos for your brand.',
    description: 'Fashion, product and lifestyle shoots planned from start to finish: models, location, styling, photographer and editing.',
    features: [
      { title: 'Fashion and lookbook shoots', text: 'Your collection photographed on models, for your website, catalogue and social media.' },
      { title: 'Product photography', text: 'Clean, sharp photos of your products for your online store and ads.' },
      { title: 'Reels and short videos', text: 'Short videos made for Instagram, TikTok and ads.' },
      { title: 'Everything arranged for you', text: 'Models, location, hair, makeup and photographer, all booked by us.' },
    ],
    deliverables: ['Edited high-resolution photos', 'Reels and short videos', 'Sizes for every social platform', 'Behind-the-scenes clips'],
  },
  {
    num: '02', slug: 'pr-media-coverage', kind: 'pr', name: 'PR & Media Coverage', tone: 'beige',
    short: 'Get your brand talked about in the press and online.',
    description: 'We write your story, send it to journalists, magazines and popular pages, and follow up until your brand gets featured.',
    features: [
      { title: 'Your brand story, written for you', text: 'Clear, ready-to-share text about who you are and what makes you different.' },
      { title: 'News sent to the media', text: 'We write about your launch and send it to journalists, magazines and news sites.' },
      { title: 'Features and mentions', text: 'We pitch your brand for articles, interviews and social media features.' },
      { title: 'Launch and event support', text: 'We plan launches and events so everything goes live at the right moment.' },
    ],
    deliverables: ['Your brand story and key messages', 'Press release', 'List of media we contacted', 'Report of all coverage you received'],
  },
  {
    num: '03', slug: 'influencer-celebrity-marketing', kind: 'influencer', name: 'Influencer & Celebrity Marketing', tone: 'lilac', platforms: ['instagram', 'tiktok', 'youtube'],
    short: 'Actresses and influencers promoting your brand.',
    description: 'We connect your brand with actresses, models and influencers, handle the deal, and make sure the content goes live on time.',
    features: [
      { title: 'The right faces for your brand', text: 'We suggest actresses and influencers whose followers match your customers.' },
      { title: 'Deals handled for you', text: 'We agree the fee, the posts and the dates, so you don\u2019t have to.' },
      { title: 'Content that feels real', text: 'Shoots, reels and stories that look natural, not like a forced ad.' },
      { title: 'Results you can see', text: 'We share reach, views and engagement after every campaign.' },
    ],
    deliverables: ['Shortlist of actresses and influencers', 'Campaign plan and dates', 'Posted content', 'Campaign results report'],
  },
  {
    num: '04', slug: 'styling-creative-direction', kind: 'styling', name: 'Styling & Creative Direction', tone: 'navy',
    short: 'We decide how every photo and video should look.',
    description: 'We plan the look of your shoot or campaign: outfits, colours, sets and props, so everything matches your brand.',
    features: [
      { title: 'Outfit styling', text: 'We choose and style outfits for models and celebrities.' },
      { title: 'Moodboards', text: 'A visual plan you approve before the shoot, so there are no surprises.' },
      { title: 'Sets and props', text: 'Backgrounds, props and lighting that fit your brand.' },
      { title: 'Direction on shoot day', text: 'We guide the models and the team on set.' },
    ],
    deliverables: ['Moodboard', 'Outfit and prop list', 'Shoot plan', 'On-set direction'],
  },
  {
    num: '05', slug: 'website-design-development', kind: 'web', name: 'Websites & Online Stores', tone: 'white',
    short: 'Websites that look great and bring in customers.',
    description: 'We design and build fast, mobile-friendly websites and online stores that make it easy for customers to contact you or buy.',
    features: [
      { title: 'Business websites', text: 'A professional site that explains what you do and gets people to contact you.' },
      { title: 'Online stores', text: 'Sell your products online with easy checkout and payments.' },
      { title: 'Landing pages', text: 'Single pages for launches, offers and ad campaigns.' },
      { title: 'Motion and 3D', text: 'Eye-catching animation that keeps people on your site, without slowing it down.' },
    ],
    deliverables: ['Website design', 'Mobile-friendly website', 'Store or contact form setup', 'Google setup'],
  },
  {
    num: '06', slug: 'social-media-ads', kind: 'meta', name: 'Meta & TikTok Ads', tone: 'lilac', platforms: ['facebook', 'instagram', 'tiktok'],
    short: 'Grow sales on Facebook, Instagram and TikTok.',
    description: 'We create and manage ad campaigns on Meta (Facebook and Instagram) and TikTok, from the first ad to the final sale.',
    features: [
      { title: 'Campaign setup', text: 'Your Meta and TikTok ad accounts, tracking and audiences set up properly.' },
      { title: 'Reels, stories and TikTok ads', text: 'Short video ads made for how people actually scroll.' },
      { title: 'Reach people again', text: 'Show ads to people who visited your page or added to cart.' },
      { title: 'Clear results', text: 'Know how many people saw, clicked and bought.' },
    ],
    deliverables: ['Ad account and tracking setup', 'Ad designs and short videos', 'Audience setup', 'Weekly results'],
  },
];
export const serviceNames = services.map((s) => s.name);

// ---------------------------------------------------------------------------
// "From moodboard to media coverage": the shoot offer, shown right after the hero
// Photos: public/production/01.jpg … 06.jpg (jpg, png or webp)
// ---------------------------------------------------------------------------
export const shootOffer = {
  title: ['From moodboard', 'to media coverage.'],
  lede: 'We plan your shoot, style it, photograph it and get it seen in the media and on the right social pages, all with one team.',
  steps: [
    { title: 'Moodboard', text: 'We plan the look, the models and the location with you.' },
    { title: 'Shoot day', text: 'Photographer, stylist, hair and makeup, all on set.' },
    { title: 'Editing', text: 'Retouched photos and short videos, ready to post.' },
    { title: 'Media coverage', text: 'We send your story to magazines, pages and influencers.' },
  ],
  frames: [
    { file: '01', title: 'Fashion campaign', details: ['Lookbook', 'Campaign photos', 'Social posts'] },
    { file: '02', title: 'Celebrity shoot', details: ['Talent booking', 'Styling', 'Press release'] },
    { file: '03', title: 'Product shoot', details: ['Store photos', 'Detail shots', 'Ad images'] },
    { file: '04', title: 'Behind the scenes', details: ['BTS video', 'Stories', 'Reels'] },
    { file: '05', title: 'Styling', details: ['Outfits', 'Props', 'Moodboard'] },
    { file: '06', title: 'Reels and video', details: ['Short videos', 'Ads', 'TikTok'] },
  ],
};

// ---------------------------------------------------------------------------
// Talent portfolio: actresses and influencers you have worked with.
// For each one, create a folder public/work/<slug>/ containing cover.jpg plus
// the work photos (01.jpg, 02.jpg … any names, sorted alphabetically).
// A folder that is not listed below still appears automatically (once it has a
// photo in it), named after the folder (e.g. public/work/sajal-aly → "Sajal Aly").
// To remove someone: delete their line below AND their folder in public/work/.
// ---------------------------------------------------------------------------
export type TalentRole = 'Celebrity' | 'Model' | 'Influencer' | 'Actress';
export interface TalentEntry {
  slug: string;
  name: string;
  role: TalentRole;
  /** one line about the work, shown on the card, e.g. "Eid campaign shoot" */
  work?: string;
  /** follower count in millions, e.g. 18.5 (used for the reach total); leave null if unsure */
  followersM?: number | null;
  // ---- Details shown on their gallery page (all optional) ----
  /** a few sentences about the project */
  about?: string;
  /** campaign or project name */
  campaign?: string;
  /** the brand the work was for */
  brand?: string;
  /** e.g. "2025" */
  year?: string;
  /** what pixalean did, e.g. ['Photoshoot', 'Styling', 'Reels'] */
  didWhat?: string[];
  /** link to the post or profile */
  link?: string;
  /** captions for single photos, by file name: { '01.jpg': 'Eid lookbook, look 1' } */
  captions?: Record<string, string>;
  /** true = a stand-in slot waiting for real details; left out of the name strip and the reach count */
  placeholder?: boolean;
}
export const talentEntries: TalentEntry[] = [
  // Celebrities
  { slug: 'hina-afridi', name: 'Hina Afridi', role: 'Celebrity', followersM: null },
  { slug: 'dananeer-mobeen', name: 'Dananeer Mobeen', role: 'Celebrity', followersM: null },
  { slug: 'laiba-khan', name: 'Laiba Khan', role: 'Celebrity', followersM: null },
  { slug: 'hania-aamir', name: 'Hania Aamir', role: 'Celebrity', followersM: null },
  { slug: 'yumna-zaidi', name: 'Yumna Zaidi', role: 'Celebrity', followersM: null },
  // Models
  { slug: 'iqra-kainat', name: 'Iqra Kainat', role: 'Model', followersM: null },
  { slug: 'aroha', name: 'Aroha', role: 'Model', followersM: null },
  { slug: 'tasha-tales', name: 'Tasha Tales', role: 'Model', followersM: null },
  // Influencers
  { slug: 'jannat-mirza', name: 'Jannat Mirza', role: 'Influencer', followersM: null },
  { slug: 'umara-kashaf', name: 'Umara & Kashaf', role: 'Influencer', followersM: null },
  { slug: 'rafya-minhas', name: 'Rafya Minhas', role: 'Influencer', followersM: null },
  { slug: 'waliya-najib', name: 'Waliya Najib', role: 'Influencer', followersM: null },
  { slug: 'aiman-zaman', name: 'Aiman Zaman', role: 'Influencer', followersM: null },
  { slug: 'zenab-raza', name: 'Zenab Raza', role: 'Influencer', followersM: null },
  { slug: 'aden-rehan', name: 'Aden Rehan', role: 'Influencer', followersM: null },
  { slug: 'Maria-Malik', name: 'Maria Malik', role: 'Influencer', followersM: null },
  { slug: 'Iman-amjad', name: 'Iman Amjad', role: 'Influencer', followersM: null },
  { slug: 'Manal-Saleem', name: 'Manal Saleem', role: 'Influencer', followersM: null },
  { slug: 'Maryam-Noor', name: 'Maryam Noor', role: 'Influencer', followersM: null },
  { slug: 'Mehwish-Amir', name: 'Mehwish Amir', role: 'Influencer', followersM: null },
  { slug: 'Ryan-Hikmat', name: 'Ryan Hikmat', role: 'Influencer', followersM: null },
  { slug: 'Seemal-Ghurki', name: 'Seemal Ghurki', role: 'Influencer', followersM: null },
  { slug: 'Esra-Abdullah', name: 'Esra Abdullah', role: 'Influencer', followersM: null },
  { slug: 'Areej-Fatima', name: 'Areej Fatima', role: 'Influencer', followersM: null },
  { slug: 'Blues-n-Cloose', name: 'BluesnCloose', role: 'Influencer', followersM: null },
  // Add more like this, with as many details as you like (they appear on their page):
  // {
  //   slug: 'first-last', name: 'First Last', role: 'Celebrity', work: 'Eid campaign shoot', followersM: 5.2,
  //   campaign: 'Eid Edit', brand: 'Brand name', year: '2025',
  //   didWhat: ['Photoshoot', 'Styling', 'Reels', 'PR'],
  //   about: 'Two-day shoot for the Eid collection: lookbook, reels and a launch post.',
  //   link: 'https://www.instagram.com/p/...',
  //   captions: { '01.jpg': 'Look 1, ivory chiffon', '02.jpg': 'Behind the scenes' },
  // },
];

// ---------------------------------------------------------------------------
// Brands you have worked with, shown in the moving strip.
// Each shows as its name until you add its logo to public/brands/, named after
// the brand (e.g. public/brands/khaadi.svg or rang-rasiya.png); then the logo
// replaces the name automatically. Logos for brands not listed here are added too.
// ---------------------------------------------------------------------------
export const brandNames: string[] = [
  'Faiza Faisal',
  'Ittehad Textile',
  'Khas Stores',
  'Zeenat Pret',
  'Xenia Formals',
  'Sardinia',
  'Rang Rasiya',
  'Raaya Pakistan',
  'Zuria Dor',
  'Emir Menswear',
  'Orior Skin',
  'Kinaari',
  'Eco Thread',
  'Hania Jibran',
  'Organic Promise',
];

// ---------------------------------------------------------------------------
// Reach numbers. Only fill in figures you can stand behind.
// value: a number (e.g. 25 with suffix 'M+') or null.
// auto: counted from your brands and faces when value is null.
// A stat without a number is simply not shown.
// ---------------------------------------------------------------------------
export type ReachAuto = 'talents' | 'brands' | 'followers';
export const reach: { heading: string; lede: string; stats: { value: number | null; suffix: string; label: string; auto?: ReachAuto }[] } = {
  heading: 'Our reach',
  lede: 'The combined audience of the actresses, influencers and brands we work with.',
  stats: [
    { value: null, suffix: 'M+', label: 'Followers across our talent', auto: 'followers' },
    { value: null, suffix: 'M+', label: 'Views on campaign content' },
    { value: null, suffix: '+', label: 'Brands we have worked with', auto: 'brands' },
    { value: null, suffix: '', label: 'Celebrities, models and influencers', auto: 'talents' },
  ],
};

// ---------------------------------------------------------------------------
// Other sections
// ---------------------------------------------------------------------------
export const aboutCaps = [
  { title: 'Get seen', text: 'Photoshoots, styling and video that make your brand look its best.', tone: 'pink' },
  { title: 'Get talked about', text: 'PR, media coverage, and campaigns with actresses and influencers.', tone: 'lilac' },
  { title: 'Get customers', text: 'Websites and Meta & TikTok ads that bring in sales.', tone: 'blue' },
] as const;

export const labItems = [
  { key: 'web', title: 'Websites & online stores', short: 'Fast, mobile-friendly sites that bring enquiries.', detail: 'Business websites and online stores, designed and built by us.' },
  { key: 'meta', title: 'Meta & TikTok ads', short: 'Reach the right people on social.', detail: 'Facebook, Instagram and TikTok campaigns, managed for you.' },
  { key: 'ads', title: 'Clear results', short: 'Know what your ads brought in.', detail: 'Weekly reports on how many people saw, clicked and bought.' },
] as const;

export const processSteps = [
  { num: '01', title: 'We talk', text: 'Tell us about your brand, your customers and what you want to achieve.',
    points: ['Free first call', 'Your goals', 'Budget and timeline'], tone: 'lilac', icon: 'chat' },
  { num: '02', title: 'We plan', text: 'You get a clear plan, a moodboard and the price before any work starts.',
    points: ['Moodboard and ideas', 'Clear price', 'Dates you approve'], tone: 'beige', icon: 'plan' },
  { num: '03', title: 'We create', text: 'Shoots, videos, websites, ads and PR, made by our team.',
    points: ['Shoot day', 'Editing and design', 'Your feedback included'], tone: 'pink', icon: 'create' },
  { num: '04', title: 'We launch and report', text: 'Your campaign goes live and we show you the results.',
    points: ['Content goes live', 'Media and influencer posts', 'Results report'], tone: 'blue', icon: 'chart' },
] as const;

export const commitments = [
  { title: 'Real results only', text: 'We report what we can prove, and show you how it was measured.',
    more: 'No made-up numbers. If something is an estimate, we say so.' },
  { title: 'One team, start to finish', text: 'Shoot, PR, influencers and ads planned together.',
    more: 'The people who plan your shoot also plan where it will be posted and promoted, so nothing gets lost.' },
  { title: 'Clear communication', text: 'You always know what is happening and what comes next.',
    more: 'One contact person, a shared timeline and simple updates at every step.' },
];

export interface Article { slug: string; tag: string; title: string; excerpt: string; tone: Tone | 'pink' | 'blue'; body: string[] }
export const articles: Article[] = [
  { slug: 'website-motion', tag: 'Websites', tone: 'blue',
    title: 'Why your website should move, but not too much',
    excerpt: 'Motion is the fastest way to show personality online. Here is how to use it without getting in the way.',
    body: [
      'Motion is the fastest way to show personality online. A headline that slides into place or a product that turns as you scroll tells visitors who you are before they read a word.',
      'The trap is treating every element as a chance to animate. When everything moves, nothing stands out, pages feel slow, and people who are sensitive to motion leave. Good motion has a job: guiding the eye, explaining a change, or rewarding a click.',
      'Our rule of thumb: one signature moment per section, quick feedback on every interaction, and a calm version for visitors who ask their device for reduced motion.',
    ] },
  { slug: 'meta-ads-that-dont-look-like-ads', tag: 'Instagram ads', tone: 'pink',
    title: "Instagram ads that don't look like ads",
    excerpt: 'People scroll past anything that looks like a banner. The ads that work look like the posts around them.',
    body: [
      'People scroll past anything that looks like a banner. The ads that work on Instagram and Facebook usually look like the posts around them: a real person, a real product, a reason to keep watching for three more seconds.',
      "That's why we plan ads and shoots together. One shoot day can give you campaign photos, short videos for reels and stories, and the different versions you need to see which one works best.",
      "Then the numbers decide. We keep what earns attention, stop what doesn't, and show ads again to people who already showed interest.",
    ] },
  { slug: 'seo-for-brands-that-care-how-they-look', tag: 'Google ranking', tone: 'lilac',
    title: 'Getting found on Google without an ugly website',
    excerpt: 'Good design and good Google ranking work together when they are planned from the start.',
    body: [
      "A beautiful site that nobody finds is a portfolio piece, not a business tool. The good news is that design and Google ranking rarely conflict when they're planned together.",
      'Keep important words in real text instead of images, give every page one clear purpose and heading, compress your images, and make sure the site loads fast on a phone.',
      "After that, content does the heavy lifting: answering the questions your customers already type into Google, in your brand's voice.",
    ] },
];