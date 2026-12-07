'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts, whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}


function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const items = [
    `${duration.months} months of access, ${screensLabel(devices)} at once`,
    `${facts.channelCount.toLocaleString('en-US')}+ live channels`,
    `${facts.vodCount.toLocaleString('en-US')}+ movies and series (VOD)`,
    '4K and Full HD streams',
    'TV guide (EPG) included',
    'Smart TV, Fire TV, MAG, phone and PC',
    'Free trial on request',
    `${facts.refundWindowDays}-day refund window`,
    '24/7 WhatsApp support',
  ];

  return (
    <article className={`plan-card${highlighted ? ' plan-card--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      <div className="plan-card__top">
        <H className="plan-card__name">{duration.label}</H>
        {badge ? <span className="plan-card__badge">{badge}</span> : <span className="plan-card__badge plan-card__badge--ghost" aria-hidden="true">&nbsp;</span>}
      </div>
      <div className="plan-card__price">
        <span className="plan-card__amount">{perMonth ?? 'On request'}</span>
        <span className="plan-card__per">/ month</span>
      </div>
      <p className="plan-card__total">
        {formatted ? <>Billed once: <strong>{formatted}</strong></> : 'Price on request'}
        {discount && <> <s>{formatMoney(discount.compareAt)}</s></>}
      </p>
      <p className="plan-card__save">
        {discount ? `10% off: you save ${formatMoney(discount.saved)}` : saving ? `Save ${saving.pct}% a month vs the ${saving.baseMonths}-month plan` : 'Smallest first payment'}
      </p>
      <ul className="plan-card__list">
        {items.map((t) => (
          <li key={t}><Icon name="check" /> <span>{t}</span></li>
        ))}
      </ul>
      <div className="plan-card__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Order {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-card__form">
          Use the order form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three plan cards side by side (3, 6 and 12 months) with a screens switch above. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="plans-wrap">
      <div className="plans-switch">
        <span className="plans-switch__label"><Icon name="screens" /> How many screens?</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className="plan-cards">
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <p className="plans-note">Every plan includes the same line-up and features. Only the length and the number of screens change the price. Nothing renews automatically.</p>
    </div>
  );
}
