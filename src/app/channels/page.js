import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexStream IPTV | 50,000+ Live Channels in 4K & Full HD';
const description =
  'FlexStream IPTV channel line-up: 50,000+ live channels and 200,000+ movies & series in 4K & Full HD, covering sport, news, kids and world TV, with a TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels and 200,000+ titles on demand"
        lead="FlexStream IPTV sorts its line-up by type and country, so live sport, news, kids’ TV and world packages stay close at hand. Everything comes with every [plan](/pricing/), in 4K or Full HD, with the TV guide included."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="The line-up as the player shows it" id="gallery-title">
            Each capture comes from a player app signed in to the service: live games beside their channel list, network stations, drama and the movie pages. Scroll the strip and click any card to open it full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas, one login" id="groups-title">
            Channel names and packages change over time, so instead of a list that would soon be out of date, here is how the line-up is arranged. Looking for one channel? [Ask us](/contact/) or check it in a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="Movies and series with proper artwork" id="vod-title">
            The library holds over 200,000 movies and series. Posters, ratings and seasons make it easy to browse.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      <section className="section section--alt" aria-labelledby="quality-title">
        <div className="container">
          <SectionHead eyebrow="Picture & guide" title="What to expect on your screen" id="quality-title" />
          <ul className="check-list check-list--big">
            <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K and the rest in Full HD. Your line and device set the limit, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> explains.</span></li>
            <li><Icon name="check" /> <span><strong>A TV guide that works.</strong> Now and next for each channel in apps that support EPG. If it looks empty, see the <Link href="/support/troubleshooting/#empty-guide">guide fix</Link>.</span></li>
            <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Servers are sized for peak evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Check your favourite channel first"
        text="Ask us before you buy, or check it yourself in a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See FlexStream IPTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
