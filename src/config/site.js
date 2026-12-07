/**
 * FlexStream IPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides the value instead of guessing.
 */

export const site = {
  name: 'FlexStream IPTV',
  shortName: 'FlexStream',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['FlexStream', 'Flexstream', 'FlexStream TV', 'Flex Stream IPTV', 'Flex Stream', 'FlexxStream', 'Flexx Stream', 'FlexxStream IPTV', 'Flexxstream', 'flexxstream.shop'],
  contentUpdated: '2026-12-07',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.flexxstream.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Premium 4K IPTV with live sport, news and a huge movie library.',
  description:
    'FlexStream IPTV is a premium 4K IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ movies and series, a TV guide, 1 to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/flexxstream-share.png',
  themeColor: '#0f1a24',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi FlexStream IPTV, I have a few questions about your IPTV plans.',
  header: 'Hello FlexStream IPTV, I have a question before I order.',
  support: 'Hello FlexStream IPTV, I need a hand with my setup.',
  help: (topic) => `Hello FlexStream IPTV, I read "${topic}" in the help centre but I am still stuck.`,
  installation: (device) => `Hello FlexStream IPTV, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi FlexStream IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi FlexStream IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hello FlexStream IPTV, can you check that a few channels I watch are in your line-up?',
  category: (name) => `Hello FlexStream IPTV, I would like to know more about ${name}.`,
  freeTrial: 'Hello FlexStream IPTV, I would like to start a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello FlexStream IPTV, I want the ${credits}-credit reseller pack (${price}).`
      : 'Hello FlexStream IPTV, I would like to know how your reseller program works.',
  resellerDemo: 'Hello FlexStream IPTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hello FlexStream IPTV, I have a question for your team.',
};
