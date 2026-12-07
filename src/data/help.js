/**
 * Support centre: topics and short articles. Each topic has a page
 * (/support/<id>/); articles are anchored sections (#<slug>).
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'FlexStream IPTV | Getting Started: Ordering, Login & First Setup',
    metaDescription: 'FlexStream IPTV getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and watch 50,000+ channels in 4K. Flex Stream help on WhatsApp 24/7.',
    intro: 'Everything for day one, from choosing a plan to playing your first channel.',
    articles: [
      { slug: 'how-ordering-works', title: 'How an order works', body: [
        'Pick your screens and plan length on the [pricing page](/pricing/), or use the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
        'A team member replies in the chat, confirms the price and the payment options, then switches your line on. This website never charges you.',
      ] },
      { slug: 'what-you-receive', title: 'Which login you will receive', body: [
        'You receive one of three login types: an **Xtream Codes** login (server address, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
        'Xtream Codes suits most modern players, because it loads the groups, the TV guide and the on-demand library together. An M3U link is a single web address that almost any player or VLC can open. A MAG portal is tied to the MAC address of the box. If an app offers both Xtream and M3U, choose Xtream first.',
      ] },
      { slug: 'choosing-a-player', title: 'Choosing a player app', body: [
        'FlexStream IPTV plays inside third-party player apps. The best one depends on your device, so the team names a player that works well on your model today.',
        'Once it is installed, follow the [guide for your device](/installation/). You can install the player on several devices; your plan decides how many stream together.',
      ] },
      { slug: 'first-sign-in', title: 'Your first sign-in', body: [
        'Type the details exactly as sent. Logins are case-sensitive and a trailing space causes an error. The first sync downloads the channel list and the guide, which may take a minute or two.',
        'Afterwards, star the channels you watch daily so they appear first.',
      ] },
      { slug: 'free-trial-steps', title: 'How the free trial works', body: [
        'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
        'The team sends trial access in the chat. You pay nothing and only choose a plan if you are happy. The [plan guide](/blog/choose-iptv-subscription/) lists what to check during a test.',
      ] },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'FlexStream IPTV | Troubleshooting: Buffering, Login & TV Guide Fixes',
    metaDescription: 'FlexStream IPTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a channel that will not start and crashing apps. WhatsApp help 24/7.',
    intro: 'Fast fixes for the problems we see most. If none of them work, the team is on WhatsApp day and night.',
    articles: [
      { slug: 'buffering', title: 'Channels buffer or freeze', body: [
        'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, console updates and other streams in the house.',
        'Check you are inside your plan’s screen limit: a phone or second TV left playing counts too. The [buffering article](/blog/stop-iptv-buffering/) walks through every check.',
      ] },
      { slug: 'login-error', title: 'The player refuses my login', body: [
        'Retype the details by hand. Look for capital letters, the number 0 against the letter O, and a missing “http://” or port in the server address.',
        'If the error stays, send a photo of it to the [team](/contact/). We can check your line and send the details again.',
      ] },
      { slug: 'empty-guide', title: 'The TV guide is empty', body: [
        'Guide data often arrives a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
        'Some players only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
      ] },
      { slug: 'one-channel-down', title: 'One channel does not play', body: [
        'Open two or three other channels. If they work, only that channel is affected, so send us its exact name and group.',
        'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
      ] },
      { slug: 'app-crashes', title: 'The player keeps closing', body: [
        'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
        'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
      ] },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'FlexStream IPTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'FlexStream IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      { slug: 'renewing', title: 'Renewing your plan', body: [
        'Plans never renew on their own, because this website keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
      ] },
      { slug: 'upgrading-screens', title: 'Adding another screen', body: [
        'Need one more screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
      ] },
      { slug: 'refunds', title: 'Refunds', body: [
        'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
      ] },
      { slug: 'account-safety', title: 'Keeping your login private', body: [
        'Your login is for your own household. Do not post it online or share it outside your home: shared lines can be suspended, and extra viewers use up your screens.',
      ] },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
