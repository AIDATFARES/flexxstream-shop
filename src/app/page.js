import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'FlexStream IPTV | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'FlexStream IPTV (Flex Stream): 50,000+ live channels and 200,000+ movies & series in 4K & Full HD, TV guide, 1 to 3 screens, free trial and 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      <section className="fx-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero/fx-hero-posterwall.webp"
          alt="A wall of movie and series posters from the FlexStream IPTV on-demand library"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="fx-hero__bg"
        />
        <div className="fx-hero__overlay" aria-hidden="true" />
        <div className="container fx-hero__inner">
          <div className="fx-hero__copy">
            <p className="mi-hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official website'}
            </p>
            <h1 id="hero-title">FlexStream IPTV – The Premier IPTV Provider for the USA, Canada, and Europe</h1>
            <p className="lead">
              Live TV, sport and a deep movie library without a cable contract. FlexStream IPTV streams <Link href="/channels/">50,000+ live channels</Link> and more than 200,000 movies and series in up to 4K, on servers with 99.9% uptime. It plays on the <Link href="/devices/">TV, stick or phone you already own</Link>, and each device has its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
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

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From order to first channel in three steps" id="how-title">
            No engineer, no dish, no rented box. A [supported device](/devices/) and a home internet line are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="FlexStream IPTV plans: 3, 6 or 12 months" id="plans-title">
            Every plan opens the full [channel line-up](/channels/), the movie and series library, 4K and Full HD streams, the TV guide and [round-the-clock help](/support/). The longer the plan, the lower the monthly cost.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p) => (
              <div key={p.title} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="A look inside the player" id="gallery-title">
            Unedited captures from a player app: live sport with its channel list, network stations, drama and movie pages. All of it is included in one [FlexStream IPTV plan](/pricing/), and the [channels page](/channels/) explains how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Movies & series" title="200,000+ movies and series on demand" id="vod-title">
            New releases, family films and full series, each with a poster, a rating and seasons in order. The strip below shows the kind of artwork you browse in the player.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live channels and on demand, in clear sections" id="cats-title">
            Sport, movies, news, family and world TV each have their own place, so tonight’s match or the next episode is a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens you already have" id="devices-title">
            FlexStream IPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and every one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business with FlexStream IPTV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own prices. One credit covers one month of one screen, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the team</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before joining" id="faq-title">
              Short answers to the most common questions. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Practical IPTV guides" id="blog-title">
            Two long, hands-on articles from the FlexStream IPTV team. More on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when you are"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View FlexStream IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
