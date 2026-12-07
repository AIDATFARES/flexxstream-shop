import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexStream IPTV | IPTV Reseller Panel: Credit Packs from $399';
const description =
  'FlexStream IPTV reseller program: credit packs from $399, your own panel and your own prices. Resell 50,000+ channels in 4K with 24/7 WhatsApp backup from our team.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, choose the length and the screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they expire so clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever the client’s device needs.' },
  { icon: 'coins', title: 'Credit balance in view', text: 'See how many credits remain and what a new line will cost before you create it.' },
  { icon: 'gift', title: 'Test lines', text: 'Give prospects a short test before they pay, as we do for our own customers.' },
  { icon: 'chat', title: 'Backup from the team', text: 'Reach us on WhatsApp 24/7 for anything the panel does not cover.' },
];

const creditRows = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel working and ask your questions before spending anything.' },
  { title: 'Choose a credit pack', text: 'Pick a pack below and send the request on WhatsApp.' },
  { title: 'Get panel access', text: 'We confirm payment and send your reseller login.' },
  { title: 'Open your first line', text: 'Create a client line, share the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Become a FlexStream IPTV reseller"
        lead="As a FlexStream IPTV reseller you get your own panel and a credit balance. You create client lines, renew them and decide what to charge. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as our direct customers, sold under your name."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits become client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you create or renew a line, so you know your cost before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditRows.map((r) => (
              <div key={r.months} className="card credit-card">
                <h3>{r.label}</h3>
                <ul>
                  {[1, 2, 3].map((n) => <li key={n}><span>{n} screen{n > 1 ? 's' : ''}</span> <strong>{r.months * n} credits</strong></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your starting balance" id="packs-title">
            Bigger packs lower the price per credit. Every pack is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="grid grid--5 pack-cards">
            {packs.map((p) => (
              <div key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="btn btn--secondary btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your margin" id="calc-title">
            Enter how many one-screen clients you expect and the monthly price you want to charge. The numbers change as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f) => (
              <div key={f.title} className="card">
                <div className="icon-badge"><Icon name={f.icon} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first client in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling FlexStream IPTV"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
