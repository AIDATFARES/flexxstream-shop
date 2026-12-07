import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexStream IPTV | About Us: 4K IPTV with Real People Behind It';
const description =
  'FlexStream IPTV (Flex Stream) is a 4K IPTV service for the USA, Canada & Europe with 50,000+ channels, 200,000+ movies & series, free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with every fact in front of you.' },
  { icon: 'devices', title: 'Use what you own', text: 'The service runs on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that matter to you.' },
  { icon: 'chat', title: 'Real replies', text: 'Your message reaches a person who looks at your setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About FlexStream IPTV"
        lead="FlexStream IPTV (also written FlexStream, Flex Stream or FlexxStream) is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, with no cable contract, no satellite dish and no technical background required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/player/fx-tv-drama-scene.webp" alt="FlexStream IPTV player with an entertainment channel group and a drama scene playing" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We stream live channels and an on-demand library over your home internet, in up to 4K. You add a player to a <Link href="/devices/">device you already own</Link>, enter the login we send and the whole line-up appears, grouped by type and country.
            </p>
            <h2>Why we do it this way</h2>
            <p>
              Few homes watch on a single screen any more. The match is on in the lounge, a drama plays on a tablet and the news runs on a phone. We built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="FlexStream IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles behind the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            FlexStream IPTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Looking for something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A place for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs at prices they choose.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
