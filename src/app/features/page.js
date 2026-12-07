import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexStream IPTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'FlexStream IPTV features: 50,000+ live channels and 200,000+ movies & series in 4K & Full HD, TV guide, Xtream, M3U & MAG logins, 1 to 3 screens and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels you can actually navigate',
    text: 'Every channel sits in a group by type and country, with its name and the programme on air. Move between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'Now and next in the TV guide', 'Favourites in most apps'],
    image: '/images/player/fx-network-drama-live.webp',
    alt: 'FlexStream IPTV player with network channels listed by city and a drama scene playing',
    w: 1920,
    h: 956,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ movies and series when live TV can wait',
    text: 'Movies and series have their own sections with posters and ratings. Episodes are in season order, and most players resume at the minute you stopped.',
    points: ['Movies and complete series', 'Posters, ratings and short synopses', 'Resume where you left off in most apps'],
    image: '/images/player/fx-movie-library.webp',
    alt: 'FlexStream IPTV movie category shown as a wall of posters',
    w: 1920,
    h: 953,
  },
  {
    eyebrow: 'Sport',
    title: 'Game-day channels, grouped by league',
    text: 'Football, basketball, baseball, American football, racing and fights have their own groups, so on a busy night the match you want is a short scroll away.',
    points: ['Single-game channels in many packages', 'Replays for popular leagues', 'Kick-off times in the guide'],
    image: '/images/player/fx-football-match.webp',
    alt: 'FlexStream IPTV player showing a football match with other fixtures in the channel list',
    w: 1920,
    h: 951,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="FlexStream IPTV features, explained"
        lead="FlexStream IPTV puts live TV, an on-demand library, a TV guide and a choice of logins into one subscription. This page shows what each feature means in daily use, so you know what you get before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <div className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </div>
            <div>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="One subscription, three ways to sign in" id="login-title">
            We send the login type that fits your device. The [login guide](/support/getting-started/#what-you-receive) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the guide and the on-demand library together, which is why most current players prefer it.</p></div>
            <div className="card"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
