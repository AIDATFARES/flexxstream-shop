/**
 * Supported devices. FlexStream IPTV plays inside player apps, so a device is
 * supported when a compatible player exists for it. `supported: false` hides it.
 */
const LOGIN = '/support/getting-started/#what-you-receive';

export const devices = [
  { slug: 'firestick', name: 'Amazon Fire TV & Firestick', short: 'Firestick', seoName: 'Firestick & Fire TV', group: 'tv', icon: 'stick', store: 'Amazon Appstore',
    summary: `Plug the stick into a free HDMI port, install a player from the Amazon Appstore and type in your [Xtream or M3U details](${LOGIN}). The simplest upgrade for a TV that is not smart.`, supported: true },
  { slug: 'android-tv', name: 'Android TV & Google TV', short: 'Android TV', group: 'tv', icon: 'tv', store: 'Google Play Store',
    summary: 'Sony, TCL, Hisense, Philips, Chromecast with Google TV and NVIDIA Shield all use Google Play, exactly like [Android phones](/installation/android/).', supported: true },
  { slug: 'samsung-tv', name: 'Samsung Smart TV', short: 'Samsung TV', group: 'tv', icon: 'tv', store: 'Samsung Apps (Smart Hub)',
    summary: 'Most Tizen TVs need nothing extra: choose a player in Samsung Apps and sign in. [LG TVs](/installation/lg-tv/) follow a very similar path.', supported: true },
  { slug: 'lg-tv', name: 'LG Smart TV', short: 'LG TV', group: 'tv', icon: 'tv', store: 'LG Content Store',
    summary: 'webOS TVs fetch a player from the LG Content Store and play FlexStream IPTV without another box, much like [Samsung TVs](/installation/samsung-tv/).', supported: true },
  { slug: 'apple-tv', name: 'Apple TV', short: 'Apple TV', group: 'tv', icon: 'box', store: 'App Store',
    summary: 'tvOS players and the Siri Remote make a neat living-room setup, and many of the same apps also run on [iPhone and iPad](/installation/iphone/).', supported: true },
  { slug: 'mag', name: 'MAG set-top boxes', short: 'MAG box', seoName: 'MAG Box', group: 'tv', icon: 'box', store: null,
    summary: `No app needed: send the MAC address from the box label, then enter the portal address in the settings. The [login guide](${LOGIN}) explains portals.`, supported: true },
  { slug: 'iphone', name: 'iPhone & iPad', short: 'iPhone & iPad', group: 'mobile', icon: 'phone', store: 'App Store',
    summary: 'Watch on iOS and iPadOS while you travel, then send the picture to the big screen with [Apple TV](/installation/apple-tv/) or AirPlay at home.', supported: true },
  { slug: 'android', name: 'Android phones & tablets', short: 'Android mobile', seoName: 'Android Phone & Tablet', group: 'mobile', icon: 'tablet', store: 'Google Play Store',
    summary: 'Galaxy, Pixel, Xiaomi and other Android devices use the same players as [Android TV](/installation/android-tv/), so one login works on both.', supported: true },
  { slug: 'windows', name: 'Windows PC', short: 'Windows', group: 'computer', icon: 'laptop', store: 'Microsoft Store',
    summary: `Use a Microsoft Store player at your desk, or open your [M3U playlist](${LOGIN}) in a desktop player such as VLC.`, supported: true },
  { slug: 'mac', name: 'Mac', short: 'Mac', group: 'computer', icon: 'laptop', store: 'Mac App Store',
    summary: 'On a MacBook or iMac, choose a Mac App Store player or VLC, the same way as on [Windows](/installation/windows/).', supported: true },
];

export const deviceGroups = [
  { id: 'tv', label: 'TVs, sticks and set-top boxes' },
  { id: 'mobile', label: 'Phones and tablets' },
  { id: 'computer', label: 'Computers' },
];

export const supportedDevices = () => devices.filter((d) => d.supported);
