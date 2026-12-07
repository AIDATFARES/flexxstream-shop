import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay app-neutral: the
 * FlexStream IPTV team tells each customer which login type applies and which
 * player runs best on their hardware.
 */
const LOGIN = '/support/getting-started/#what-you-receive';

const loginStep = {
  title: 'Enter your FlexStream IPTV login',
  body: `Pick the [login type](${LOGIN}) that matches what we sent: Xtream Codes (server address, username, password) or an M3U link. Type the values slowly. Logins are case-sensitive, and one extra space after the password is the most common reason for a “login failed” message.`,
};

const firstLoadStep = {
  title: 'Let the first load finish',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. When it is done, open a group, play a channel and star the ones you watch most so they move to the top.',
};

const sharedRequirements = [
  'An active FlexStream IPTV plan or free trial, with the login we sent on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  { q: 'The app rejects my login', a: 'Type the details by hand instead of pasting them. Watch for capital letters, the number 0 against the letter O, and make sure the server address begins with “http://” and ends with its port. Still refused? Send a screenshot through the [contact page](/contact/).' },
  { q: 'Channels pause or buffer', a: 'Restart the device and the router, use a cable if you can and pause big downloads on the network. Also check you are inside the screen limit of [your plan](/pricing/). The [buffering article](/blog/stop-iptv-buffering/) lists every step.' },
  { q: 'The TV guide is empty', a: 'Guide data can land a few minutes after the first login. If it stays blank, look for “Refresh EPG” or “Update guide” in the settings. More ideas are on the [troubleshooting page](/support/troubleshooting/#empty-guide).' },
];

const deviceGuides = {
  firestick: {
    intro: 'A Fire TV Stick turns almost any TV with an HDMI port into a FlexStream IPTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) once and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, highlight Find and choose Search. You can also hold the microphone button on the remote and say the name of the player the team suggested.' },
      { title: 'Download the player', body: 'Open the app page, select Get or Download and wait until the button says Open. Not sure which player to choose? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings, Applications, Manage Installed Applications, pick the player and select Clear cache, then Force stop. Restart the stick from Settings, My Fire TV, Restart. A nearly full stick is the usual culprit, so remove apps you do not use.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, plus Chromecast with Google TV and NVIDIA Shield, take players straight from Google Play. After you sign in, FlexStream IPTV feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, launch the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the team recommended or the one named on the [getting started page](/support/getting-started/), then select Install and Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings, Apps, choose the player and clear its cache and storage. Restart the device from Settings, System, Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and ship with a store full of IPTV players. Some let you type your FlexStream IPTV login on the TV; others show a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the search icon to find the player the team named.' },
      { title: 'Install and launch it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your FlexStream IPTV M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [FlexStream IPTV team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'App catalogues differ by country and model year. Ask us for an alternative for your TV, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro: 'LG TVs use webOS and the LG Content Store. Install a player there and FlexStream IPTV plays directly on the TV with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Get the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your FlexStream IPTV playlist. If not, type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable where possible. The [buffering article](/blog/stop-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, FlexStream IPTV plays inside an App Store player controlled with the Siri Remote, which gives one of the tidiest living-room setups. Guides for every other device are in the [setup guide hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K with a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, choose Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings, System, Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro: 'MAG boxes skip apps altogether. They load FlexStream IPTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to FlexStream IPTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “FlexStream IPTV”, enter the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The FlexStream IPTV channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” at start-up', a: `Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login guide](${LOGIN}) explains how portal logins work.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, FlexStream IPTV travels with you on iPhone and iPad: to the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Go to Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot, so the [buffering article](/blog/stop-iptv-buffering/) has tips for keeping usage down.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so FlexStream IPTV goes wherever you have a [stable connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, pick your player, then Battery, and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use a dedicated IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch FlexStream IPTV in a native Mac App Store player or open the playlist in VLC, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: `In an IPTV player, enter your FlexStream IPTV login. In VLC, choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        { q: `Which player is best on ${d.short}?`, a: 'Players change often, so the [FlexStream IPTV team](/contact/) recommends one that works well on your exact model at the time you ask. Message us whenever you like.' },
        { q: `Does one plan cover ${d.short} and my other devices?`, a: 'Yes. Install the player on every device you own. How many can stream at once depends on the [screens in your plan](/pricing/).' },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
