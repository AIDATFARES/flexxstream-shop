/** Marketing content blocks. Every claim here must stay accurate for FlexStream IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekend rounds, European cup nights and international fixtures, with kick-off times visible in the TV guide before the match starts.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Sports networks plus single-game channels, so one fixture is easy to spot on a night with a dozen games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and combat sports', text: 'Race weekends, onboard cameras, boxing cards and MMA events sit in their own groups on the nights they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A big movie catalogue', text: 'New releases, older favourites and genre collections, each title with a poster, a rating and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Full series, season by season', text: 'Start at episode one or carry on where you stopped. Seasons and episodes are listed in order inside every show.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Separate 4K sections', text: 'Ultra HD channels and titles have their own groups, with Full HD copies nearby for slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels on air all day, from the morning bulletin to live breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The major networks and their local stations, sorted by city, each showing what is on now and next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Travel, food, nature, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids channels', text: 'Cartoon and children channels sit in separate groups, and most player apps can hide them from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and family films in the on-demand library for lazy weekend afternoons.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from home countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for households that switch between two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'View the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice arrives as a ready-written message. Once payment is agreed, your [login details](/support/getting-started/#what-you-receive) come back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install and watch', text: 'Follow the [guide for your device](/installation/), type in your login and the channel list loads. The team is online if you get stuck.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'vod', label: 'Movies & series' },
  { id: 'live', label: 'Live TV' },
];

const S = (name) => `/images/player/fx-${name}.webp`;

const SIZE = {
  'movie-library': [1920, 953], 'football-match': [1920, 951], 'network-drama-live': [1920, 956], 'nfl-replay': [1920, 959],
  'mlb-package': [1920, 949], 'nba-courtside': [1920, 952], 'tv-drama-scene': [1920, 951], 'film-mercy': [1920, 951],
  'film-spiderman': [1920, 947], 'family-special': [1920, 945], 'film-outcome': [1920, 946],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('fx-', '').replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'nba', cat: 'sport', tag: 'Basketball', image: S('nba-courtside'), title: 'A basketball game next to its channel list', text: 'A live game in the player, with the basketball channel group listed on the left and the schedule underneath.' },
  { id: 'movies', cat: 'vod', tag: 'Movies', image: S('movie-library'), title: 'A poster wall of movies', text: 'A movie category laid out as posters, with the year and rating on each tile and the category list on the side.' },
  { id: 'football', cat: 'sport', tag: 'Football', image: S('football-match'), title: 'A football match on a sports package', text: 'A match in play on a sports channel, with other fixtures from the same package queued in the list.' },
  { id: 'network', cat: 'live', tag: 'Networks', image: S('network-drama-live'), title: 'Network channels with live previews', text: 'Network channels listed by city, a scene from a drama playing and the programme bar below it.' },
  { id: 'nfl', cat: 'sport', tag: 'American football', image: S('nfl-replay'), title: 'Game replays for the NFL season', text: 'A replay package where each game has its own channel, with the scoreboard visible in the picture.' },
  { id: 'mercy', cat: 'vod', tag: 'Movie page', image: S('film-mercy'), title: 'A movie page with its player', text: 'The detail page of a film: title, a full-width player with controls and the category list beside it.' },
  { id: 'mlb', cat: 'sport', tag: 'Baseball', image: S('mlb-package'), title: 'One channel for every ball game', text: 'A baseball package with every game on a separate channel, named by teams and start time.' },
  { id: 'drama', cat: 'live', tag: 'Drama', image: S('tv-drama-scene'), title: 'Live drama on an entertainment channel', text: 'An entertainment group with a drama scene playing and channel names on the left.' },
  { id: 'spiderman', cat: 'vod', tag: 'Movie page', image: S('film-spiderman'), title: 'Another film, same simple layout', text: 'A second movie page showing how every title opens in the same clean player with its details underneath.' },
  { id: 'family', cat: 'vod', tag: 'Family', image: S('family-special'), title: 'Animated specials for all ages', text: 'A family section with an animated special playing, one of many cartoon titles in the library.' },
  { id: 'outcome', cat: 'vod', tag: 'Movie page', image: S('film-outcome'), title: 'New releases in the movie section', text: 'A recent release open in the player, with the Apple-style movie category highlighted on the left.' },
];

/** Headline numbers (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home regions' },
];

export const features = [
  { icon: 'spark', title: '4K and Full HD picture', text: 'Many channels and titles play in 4K Ultra HD and the rest in Full HD. The final result also depends on [your connection](/blog/stop-iptv-buffering/) and your screen.' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads inside supported apps, so you can see tonight in one scroll instead of flicking through channels.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login guide](/support/getting-started/#what-you-receive) explains which one suits each app.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel list](/channels/) stays easy to browse.' },
  { icon: 'screens', title: 'One to three screens', text: 'Install the app on as many devices as you like. Your [plan](/pricing/) decides how many play at the same moment.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A person looks at your setup and answers with a fix.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and internet line before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it first', text: 'A [free trial](/free-trial/) lets you watch FlexStream IPTV on your own screen before you pay.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) shows its length, its screens and its monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from all over the world.' },
];
