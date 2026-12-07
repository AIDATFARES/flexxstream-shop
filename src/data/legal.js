import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that match how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to supply. Have them reviewed; while `legalReviewed` is false each page shows a notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“FlexStream IPTV”, “we”, “us”)` : 'FlexStream IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}: to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'FlexStream IPTV | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'FlexStream IPTV terms of service in plain English: how orders and activation work, screen limits, household use, refunds and support for FlexStream IPTV customers.',
    description: 'The rules that apply when you browse this website or buy a FlexStream IPTV plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['FlexStream IPTV gives you access to an internet television service. After your order is confirmed we send login details to enter in a compatible player app made by someone else. We do not build, sell or control those apps.', 'Channels and on-demand titles change over time, and we cannot guarantee that one particular channel or title will always be available.'] },
      { h: '3. Ordering and payment', p: ['Orders are placed by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website takes no payments.', facts.paymentMethods.length ? `We accept: ${facts.paymentMethods.join(', ')}.` : 'We confirm the available payment methods in the chat before you pay.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play at the same time. You may install the player on more devices, but only that number can stream together.', 'Your login is for your household. Sharing it outside your home, reselling it or publishing it can lead to suspension without a refund.'] },
      { h: '5. Fair and lawful use', p: ['You agree not to use the service for anything unlawful, not to interfere with it, not to record or redistribute streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, FlexStream IPTV is not responsible for indirect or consequential losses linked to the service. Nothing here limits your statutory consumer rights.'] },
      { h: '10. Changes', p: ['We may update these terms. The date at the top of the page tells you which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`For questions about these terms, reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'FlexStream IPTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'FlexStream IPTV privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data kept and how to use your data rights.',
    description: 'What this website and the FlexStream IPTV team collect, why, and what you can choose.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['This website has no customer accounts and keeps no form entries. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process standard technical data, such as IP address, browser type and requested pages, to deliver the site securely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If that changes we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, and then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers that help us run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Updates', p: ['We may change this policy. The “last updated” date above shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'FlexStream IPTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'FlexStream IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, ask for a refund. Steps and conditions explained.',
    description: 'When a FlexStream IPTV plan qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They are normally not given when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not change any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'FlexStream IPTV | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'FlexStream IPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can report a copyright concern to FlexStream IPTV and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['FlexStream IPTV respects the rights of content owners and expects customers to do the same. We review each copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. How to send a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'The copyrighted work you believe is infringed', 'The material or channel concerned, described well enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
