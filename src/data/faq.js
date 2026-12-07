const LOGIN = '/support/getting-started/#what-you-receive';

export const faqCategories = [
  {
    id: 'basics',
    title: 'About FlexStream IPTV',
    items: [
      { q: 'What is FlexStream IPTV?', a: 'FlexStream IPTV is an IPTV subscription: live TV and an on-demand library delivered over your internet line instead of a cable or satellite box. You install a player app on a TV, stick, phone or computer, type in one login and the whole line-up loads. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is it written FlexStream IPTV, Flex Stream or FlexxStream?', a: 'The name is FlexStream IPTV, and that is how most people search for it. You will also see it typed as FlexStream, Flex Stream, Flex Stream IPTV, FlexxStream or Flexx Stream, with a double x like our web address flexxstream.shop. They all mean the same service. Note that “Flex IPTV” is a different thing: a player app, not a provider.' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ movies and series, sorted by country and category, in 4K and Full HD, with a TV guide. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. FlexStream IPTV runs over broadband only. You need a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can check the picture on your own TV and connection.' },
      { q: 'Which regions is it made for?', a: 'FlexStream IPTV is built for homes in the USA, Canada and Europe, and the line-up includes channels from around the world. Living elsewhere? [Ask us first](/contact/) and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'Plans last 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) lists every price with its monthly cost.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. Install the app on as many devices as you like; your plan sets how many can stream together.' },
      { q: 'Are two screens cheaper than two separate plans?', a: 'Yes. A two-screen plan costs 10% less than two one-screen plans of the same length.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually, yes. [Message us](/contact/) with your current plan and the team will tell you how to add a screen or renew.' },
      { q: 'Will my card be charged again automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work with FlexStream IPTV?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I use?', a: `It depends on your device. When you order, the team suggests a player that runs well on your model, and the [login guide](${LOGIN}) explains what each type of app needs.` },
      { q: 'Does it work while I travel?', a: 'Yes. The login works on any internet connection, at home or away, as long as you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How do I receive my login?', a: `After your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. The [login guide](${LOGIN}) compares the three.` },
      { q: 'Is the setup difficult?', a: 'No. Install a player, enter your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The programme guide (EPG) is included and shows now and next in apps that support it. If it looks empty, see the [guide fix](/support/troubleshooting/#empty-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. Nothing is ever charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan for about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router beats Wi-Fi. The [buffering article](/blog/stop-iptv-buffering/) goes through each check.' },
      { q: 'One channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) lists more fixes.' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the free trial cost anything?', a: 'No. Trying FlexStream IPTV is free and you hand over no card details. Your test access arrives on WhatsApp.' },
  { q: 'What should I test?', a: 'Live channels, the TV guide and the picture on your own device and connection. List the channels you care about in the form, and read the [plan guide](/blog/choose-iptv-subscription/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit equals one month of service for one client screen. A 12-month single-screen line uses 12 credits; a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. Charge what suits your market. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team will show you how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are the first contact for your clients. FlexStream IPTV supports you, the reseller, on WhatsApp 24/7, and your clients can use the public [setup guides](/installation/).' },
];
