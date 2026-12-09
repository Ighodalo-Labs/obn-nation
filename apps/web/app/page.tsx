import Image from 'next/image';
import { CHANNEL_NAME } from '@/lib/channel';
import { MobileMenu } from '@/components/MobileMenu';
import { NewsletterBar } from '@/components/NewsletterBar';
import { LegalHost } from '@/components/legal/LegalHost';
import { LegalLinks } from '@/components/legal/LegalLinks';
import { BRAND_HEARTS, BRAND_TAGLINE } from '@/lib/brand';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingMotion } from '@/components/landing/LandingMotion';
import { ListingCard } from '@/components/landing/ListingCard';
import { ArrowUpRight, Check } from 'lucide-react';


const ABOUT = [
  'OBN NATION (One Beta Nation) is a Nigerian community-driven decluttering and asset-liquidation marketplace and advertising company. We connect people with products, services, opportunities and trusted transactions by helping individuals and businesses turn unused assets into value.',
  'Through our community networks, advertising channels and associate network, we help sellers reach potential buyers while making quality, affordable items more accessible to our communities. Our model combines community commerce, marketing and trust-focused transaction support.',
  'We believe that trust is an asset, reputation is capital, and integrity is a long-term business strategy. Our mission is to make buying, selling and decluttering easier by connecting people and creating value within our communities.',
];

const STEPS = [
  { n: '1', color: 'bg-brand-red', title: 'Add your item', text: 'Take clear photos, record a short video and set your price. It all happens on your phone.' },
  { n: '2', color: 'bg-brand-blue', title: 'An admin checks it', text: 'Someone in your region reviews it. If it is not right, you get the reason and a link to fix it.' },
  { n: '3', color: 'bg-brand-green', title: 'It goes live', text: 'Approved items join the regional pool, ready for buyers in your community.' },
];

/** Hero slides. To use the client's real photos, change only `src` and `alt` here. Each slide shows its own text. */
const HERO_SLIDES = [
  { src: '/photos/living-room.webp', pos: 'object-[70%_50%]', alt: 'A sofa and coffee table in a tidy living room', kicker: 'One Beta Nation', lines: ['Someone near you', 'needs what you don’t.'], body: 'List an item in minutes. An admin checks it. Then it is ready for buyers in your community.' },
  { src: '/photos/tv-wall.webp', pos: 'object-[50%_45%]', alt: 'A TV on the wall of a living room', kicker: 'TVs and electronics', lines: ['Give your TV', 'a new home.'], body: 'Add photos and a short video of the real item. We check every listing before anyone sees it.' },
  { src: '/photos/kitchen.webp', pos: 'object-center', alt: 'A kitchen with a washing machine and fridge', kicker: 'Fridges and kitchen', lines: ['Still working?', 'Someone needs it.'], body: 'Fridges, cookers and washing machines. If it works, list it today and let your region help it find a buyer.' },
  { src: '/photos/devices.webp', pos: 'object-[40%_55%]', alt: 'A phone, tablet and laptop on a wooden table', kicker: 'Phones and computers', lines: ['Sell safely.', 'Your number stays private.'], body: 'Buyers never see your phone number. A trusted admin in your region handles the contact.' },
] as const;

const TILES = [
  { label: 'Phones', src: '/photos/devices.webp', alt: 'A phone, tablet and laptop on a wooden table', span: 'sm:row-span-2', pos: 'object-[30%_50%]' },
  { label: 'TVs', src: '/photos/tv-wall.webp', alt: 'A TV on the wall of a tidy living room', span: 'sm:col-span-2', pos: 'object-[50%_42%]' },
  { label: 'Computers', src: '/photos/devices.webp', alt: 'A laptop and tablet on a desk', span: '', pos: 'object-[10%_95%]' },
  { label: 'Fridges and kitchen', src: '/photos/kitchen.webp', alt: 'A kitchen with a washing machine and fridge', span: '', pos: 'object-center' },
  { label: 'Furniture', src: '/photos/living-room.webp', alt: 'A sofa and coffee table in a living room', span: 'sm:col-span-2', pos: 'object-[80%_70%]' },
];
const MORE = ['Generators', 'Other'];

const TRUST = [
  { n: '01', title: 'Checked before it shows', text: 'An admin in your region reviews every listing before any buyer sees it.', bg: 'bg-brand-red' },
  { n: '02', title: 'Clear reasons, easy fixes', text: 'If a listing is turned down, you get the reason and a link to fix it and send it again.', bg: 'bg-brand-green' },
  { n: '03', title: 'Bad sellers are blocked', text: 'Admins can block a seller for good. Honest sellers keep the marketplace worth using.', bg: 'bg-brand-blue' },
];

const VALUES = [
  { title: 'Trust is an asset', bar: 'bg-brand-red' },
  { title: 'Reputation is capital', bar: 'bg-brand-green' },
  { title: 'Integrity is strategy', bar: 'bg-brand-blue' },
];

const FAQ = [
  { q: 'How do I sign in?', a: `Enter your phone number. We send you a code on ${CHANNEL_NAME}. No password to remember.` },
  { q: 'What do I need to list an item?', a: 'One to six clear photos, one short video of up to 60 seconds, a title, a price and your location. The app shrinks the files for you.' },
  { q: 'Who checks my listing?', a: 'An admin for your region. Your region comes from the link you joined with.' },
  { q: 'What if my listing is turned down?', a: 'You see the reason. Use the link we give you to fix it and send it again. The link works for 30 days.' },
  { q: 'How many items can I list in a day?', a: 'Up to 10 a day.' },
];

// LP-4: title, description from the first sentence of the About copy, and Open Graph.
export const metadata: Metadata = {
  title: 'OBN NATION — Connecting People',
  description: ABOUT[0].split('. ')[0] + '.',
  openGraph: { title: 'OBN NATION — Connecting People', description: ABOUT[0].split('. ')[0] + '.', type: 'website' },
};

const FULL = 'ml-[calc(50%-50vw)] w-screen';
const BLEED = '';
const INNER = 'mx-auto w-full max-w-6xl px-5';
const BTN = 'flex min-h-12 items-center justify-center rounded-full px-7 text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
const H2 = 'font-display text-3xl font-bold leading-[1.08] tracking-[-0.01em] sm:text-5xl';
const NAVLINK = 'flex min-h-12 items-center rounded-full px-4 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white';

/** Gateway page (PRD 6.1). Server-rendered and complete without scripts. Motion is added on top. */
export default function Home() {
  return (
    <main className={`${FULL} bg-[#F6F6F4] text-[#0A0A0A]`}>
      <style>{`html,body{background:#F6F6F4 !important;color:#0A0A0A}`}</style>
      <LandingMotion />

      {/* Opening: logo, a red, green and blue line, then the screen lifts away. Once per visit. */}
      <div className="intro" aria-hidden="true">
        <div className="intro-bg" />
        <div className="rev rev-1" /><div className="rev rev-2" /><div className="rev rev-3" /><div className="rev rev-4" />
        <div className="intro-items">
          {['/photos/devices.webp', '/photos/living-room.webp', '/photos/tv-wall.webp', '/photos/kitchen.webp', '/photos/fan.webp'].map((src) => (
            <div key={src} className="intro-item"><Image src={src} alt="" width={300} height={300} priority /></div>
          ))}
        </div>
        <div className="intro-logo"><Image src="/brand/obn-logo-clear.webp" alt="" width={520} height={520} priority /></div>
      </div>

      {/* Top bar */}
      <header className={`${BLEED} sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/90 text-white backdrop-blur-md`}>
        <div className="flex h-1" aria-hidden="true">
          <span className="flex-1 bg-brand-red" /><span className="flex-1 bg-brand-green" /><span className="flex-1 bg-brand-blue" />
        </div>
        <div className={`${INNER} flex items-center gap-2 py-2`}>
          <Link href="/" className="flex min-h-12 items-center gap-3" aria-label="OBN NATION home">
            <Image id="nav-logo" src="/brand/obn-logo-clear.webp" alt="" width={48} height={48} priority className="h-11 w-11 rounded-full bg-[#0A0A0A] p-0.5" />
            <span className="flex flex-col leading-tight">
              <span className="text-base font-semibold tracking-wide">OBN NATION</span>
              <span className="hidden text-xs text-white/60 sm:block">Connecting People</span>
            </span>
          </Link>
          <nav aria-label="Site" className="ml-auto hidden items-center md:flex">
            <a href="#how" className={NAVLINK}>How it works</a>
            <a href="#safety" className={NAVLINK}>Safety</a>
            <a href="#faq" className={NAVLINK}>FAQ</a>
            <a href="#about" className={NAVLINK}>About</a>
          </nav>
          <Link href="/list" className={`${BTN} ml-3 hidden bg-brand-red px-6 text-base text-white hover:bg-brand-green focus-visible:outline-white md:inline-flex`}>
            List an item
          </Link>
          <MobileMenu
            items={[{ href: '/#how', label: 'How it works' }, { href: '/#safety', label: 'Safety' }, { href: '/#faq', label: 'FAQ' }, { href: '/#about', label: 'About' }]}
            cta={{ href: '/list', label: 'List an item' }}
          />
        </div>
      </header>

      {/* Hero: full photo, each slide with its own message, one clear action */}
      <section className={`${BLEED} relative isolate overflow-hidden bg-[#0A0A0A]`} aria-roledescription="carousel" aria-label="What you can list">
        <div className="absolute inset-0 -z-20" aria-hidden="true">
          {HERO_SLIDES.map((h, i) => (
            <Image key={h.src} src={h.src} alt="" fill priority={i === 0} sizes="100vw" className={`slide object-cover ${h.pos}`} style={{ animationDelay: `calc(var(--intro) + ${i * 6}s - 0.5s)` }} />
          ))}
        </div>
        <div className="absolute inset-0 -z-10 bg-[#0A0A0A]/45 md:hidden" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0A]/80 via-[#0A0A0A]/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" aria-hidden="true" />
        <div className={`${INNER} flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-24 pt-16`}>
          <div className="grid">
            {HERO_SLIDES.map((h, i) => {
              const Heading = i === 0 ? 'h1' : 'h2';
              return (
                <div key={h.src} className="slide-copy col-start-1 row-start-1" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${HERO_SLIDES.length}: ${h.kicker}`} style={{ animationDelay: `calc(var(--intro) + ${i * 6}s - 0.5s)` }}>
                  <p className={`${i === 0 ? 'hero-fade ' : ''}mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/80`} style={i === 0 ? { ['--d' as string]: '.1s' } : undefined}>
                    <span className="flex h-1 w-12 overflow-hidden rounded-full" aria-hidden="true"><i className="flex-1 bg-brand-red" /><i className="flex-1 bg-brand-green" /><i className="flex-1 bg-brand-blue" /></span>
                    {h.kicker}
                  </p>
                  <Heading className="font-display max-w-4xl text-[clamp(2rem,8.2vw,3.4rem)] font-bold leading-[1.02] md:text-[clamp(3.2rem,6vw,5.2rem)] tracking-[-0.01em] text-white">
                    {h.lines.map((line, n) => i === 0
                      ? <span key={line} className="line-mask"><span style={{ ['--d' as string]: `${0.1 + n * 0.12}s` }}>{line}</span></span>
                      : <span key={line} className="block">{line}</span>)}
                  </Heading>
                  <p className={`${i === 0 ? 'hero-fade ' : ''}mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl`} style={i === 0 ? { ['--d' as string]: '.5s' } : undefined}>{h.body}</p>
                </div>
              );
            })}
          </div>
          <div className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row" style={{ ['--d' as string]: '.65s' }}>
            <Link href="/list" className={`${BTN} gap-2 bg-brand-red text-white hover:bg-brand-green focus-visible:outline-white`}>List an item <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a href="#how" className={`${BTN} border border-white/40 bg-white/10 text-white backdrop-blur hover:border-white hover:bg-white hover:text-[#0A0A0A] focus-visible:outline-white`}>See how it works</a>
          </div>
          <div className="mt-10 flex gap-2" aria-hidden="true">
            {HERO_SLIDES.map((h, i) => <span key={h.src} className="dot h-1 w-10 overflow-hidden rounded-full bg-white/25"><i className="block h-full w-full origin-left bg-white" style={{ animationDelay: `calc(var(--intro) + ${i * 6}s - 0.5s)` }} /></span>)}
          </div>
        </div>
      </section>

      {/* What you can list: photo grid */}
      <section className={`${BLEED} bg-[#E3ECE2]`} aria-labelledby="list-h"><div className={`${INNER} py-14 sm:py-20`}>
        <h2 id="list-h" className={H2} data-reveal>What you can list</h2>
        <ul className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4">
          {TILES.map((t) => (
            <li key={t.label} className={`${t.span} col-span-1`} data-reveal>
              <Link href="/list" className="photo-card group relative block cursor-pointer h-full w-full overflow-hidden rounded-3xl bg-[#0A0A0A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0A0A0A]">
                <Image src={t.src} alt={t.alt} fill sizes="(min-width:640px) 25vw, 50vw" className={`object-cover ${t.pos}`} />
                <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">Admin checked</span>
                <span className="absolute inset-x-5 bottom-4 flex items-center justify-between text-white">
                  <b className="text-lg font-semibold sm:text-xl">{t.label}</b>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-brand-red"><ArrowUpRight size={18} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-3" data-reveal>
          {MORE.map((m, i) => (
            <li key={m}>
              <Link href="/list" className={`flex min-h-12 items-center rounded-full px-6 text-base font-semibold text-white ${i === 0 ? 'bg-brand-green' : 'bg-brand-blue'}`}>{m}</Link>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={`${BLEED} bg-[#ECE6DC]`} aria-labelledby="how-h">
        <div className={`${INNER} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_.9fr]`}>
          <div>
            <h2 id="how-h" className={H2} data-reveal>Three steps. No shop to set up.</h2>
            <ol className="mt-10 flex flex-col gap-8">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-5" data-reveal>
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white ${s.color}`}>{s.n}</span>
                  <span><b className="block text-xl font-semibold">{s.title}</b><span className="mt-1 block max-w-md text-base text-[#5C5C58]">{s.text}</span></span>
                </li>
              ))}
            </ol>
            <Link href="/list" className={`${BTN} mt-10 w-fit bg-[#0A0A0A] text-white hover:bg-brand-red focus-visible:outline-[#0A0A0A]`}>Start your listing</Link>
          </div>
          <div className="relative mx-auto w-full max-w-md pb-16" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src="/photos/tv-wall.webp" alt="A TV on a wall in a tidy living room" fill sizes="(min-width:1024px) 420px, 90vw" className="object-cover object-[50%_40%]" />
            </div>
            <ListingCard mode="auto" className="absolute -bottom-0 -left-4 w-[78%] sm:-left-10" />
          </div>
        </div>
      </section>

      {/* Safety */}
      <section id="safety" className={`${BLEED} bg-[#0A0A0A] text-white`} aria-labelledby="safe-h">
        <div className={`${INNER} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
          <div>
            <h2 id="safe-h" className={H2} data-reveal>A real person checks every listing.</h2>
            <ol className="mt-10 flex flex-col">
              {TRUST.map(({ title, text, bg }) => (
                <li key={title} className="group flex gap-5 border-t border-white/10 py-6 transition-colors hover:border-white/40" data-reveal>
                  <span className={`${bg} mt-1 h-10 w-1 shrink-0 rounded-full`} aria-hidden="true" />
                  <span>
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                    <p className="mt-1 max-w-md text-base text-white/70">{text}</p>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative mx-auto w-full max-w-md" data-reveal aria-hidden="true">
            <div className="overflow-hidden rounded-3xl bg-white text-[#0A0A0A] shadow-[0_40px_90px_-30px_rgba(0,0,0,.8)]">
              <div className="flex items-center justify-between bg-[#F3F1EC] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C5C58]">
                <span>Admin review</span><span className="rounded-full bg-brand-red px-3 py-1 text-white">Waiting</span>
              </div>
              <div className="relative aspect-[16/9]"><Image src="/photos/kitchen.webp" alt="" fill sizes="400px" className="object-cover" /></div>
              <div className="px-5 pb-5 pt-4">
                <b className="font-display text-xl font-bold">Washing machine, 7 kg</b>
                <p className="text-sm text-[#5C5C58]">Port Harcourt · Neatly used</p>
                <ul className="mt-4 grid gap-2 text-sm font-medium">
                  {['Photos are clear', 'Video plays', 'Price looks fair', 'Item is allowed'].map((c) => (
                    <li key={c} className="flex items-center gap-3"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-green text-white"><Check size={13} strokeWidth={3} /></span>{c}</li>
                  ))}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-3 text-center text-sm font-semibold">
                  <span className="rounded-full border border-black/20 py-3">Reject</span>
                  <span className="rounded-full bg-brand-green py-3 text-white">Approve</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${BLEED} bg-[#F3E2DF]`} aria-labelledby="faq-h">
        <div className={`${INNER} grid gap-10 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
            <h2 id="faq-h" className={H2}>Common questions</h2>
            <p className="mt-5 max-w-sm text-lg text-[#4A3F3C]">Quick answers before you start.</p>
            <Link href="/list" className={`${BTN} mt-8 w-fit bg-[#0A0A0A] text-white hover:bg-brand-red focus-visible:outline-[#0A0A0A]`}>Start a listing</Link>
          </div>
          <div className="flex flex-col gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group overflow-hidden rounded-2xl bg-white/70 transition-colors open:bg-white hover:bg-white" data-reveal>
                <summary className="flex min-h-16 items-center gap-4 px-5 py-4 text-lg font-semibold">
                  <span className="flex-1">{f.q}</span>
                  <span className="plus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 text-xl transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 text-base text-[#5C5C58]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* About (PRD 3, client copy word for word) */}
      <section id="about" className={`${BLEED} bg-[#E2EAF4]`} aria-labelledby="about-h">
        <div className={`${INNER} py-14 sm:py-20`}>
          <h2 id="about-h" className={`${H2} max-w-4xl`} data-reveal>About OBN NATION</h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <li key={v.title} className={`${['bg-brand-red', 'bg-brand-green', 'bg-brand-blue'][i]} rounded-2xl p-6 text-white transition-transform duration-300 hover:-translate-y-1`} data-reveal>
                <b className="font-display block text-2xl font-bold leading-tight">{v.title}</b>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-8 text-lg leading-relaxed text-[#2B2B28] lg:grid-cols-3" data-reveal>
            {ABOUT.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className={`${BLEED} relative isolate overflow-hidden bg-[#0A0A0A]`}>
        <Image src="/photos/living-room.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[70%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/65 to-[#0A0A0A]/30" aria-hidden="true" />
        <div className={`${INNER} py-16 sm:py-24`}>
          <div>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.01em] text-white" data-reveal>Got something to sell?</h2>
            <p className="mt-5 max-w-lg text-lg text-white/80" data-reveal>Take photos, record a short video, set a price. An admin does the rest.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-reveal>
              <Link href="/list" className={`${BTN} gap-2 bg-brand-red text-white hover:bg-white hover:text-[#0A0A0A] focus-visible:outline-white`}>List an item <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a href="#how" className={`${BTN} border border-white/40 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white`}>See how it works</a>
            </div>
          </div>
        </div>
      </section>

      <NewsletterBar />

      <footer className={`${BLEED} mt-14 bg-[#0A0A0A] text-white/70`}>
        <div className="flex h-1" aria-hidden="true"><span className="flex-1 bg-brand-red" /><span className="flex-1 bg-brand-green" /><span className="flex-1 bg-brand-blue" /></div>
        <div className={`${INNER} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-4">
              <Image src="/brand/obn-logo-clear.webp" alt="OBN NATION" width={80} height={80} className="h-16 w-16" />
              <span className="font-display text-xl font-bold text-white">OBN NATION</span>
            </div>
            <p className="max-w-xs text-base">One Beta Nation. A community marketplace that turns things you don’t use into value.</p>
            <Link href="/list" className={`${BTN} bg-brand-red text-white transition-all hover:bg-white hover:text-[#0A0A0A] active:scale-95 focus-visible:outline-white`}>List an item</Link>
          </div>
          <nav aria-label="Footer" className="flex flex-col">
            <b className="mb-2 text-sm uppercase tracking-[0.2em] text-white">Explore</b>
            <a href="#how" className="-mx-3 flex min-h-11 items-center rounded-full px-3 transition-all hover:bg-white/10 hover:pl-5 hover:text-white active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">How it works</a>
            <a href="#safety" className="-mx-3 flex min-h-11 items-center rounded-full px-3 transition-all hover:bg-white/10 hover:pl-5 hover:text-white active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Safety</a>
            <a href="#faq" className="-mx-3 flex min-h-11 items-center rounded-full px-3 transition-all hover:bg-white/10 hover:pl-5 hover:text-white active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">FAQ</a>
            <a href="#about" className="-mx-3 flex min-h-11 items-center rounded-full px-3 transition-all hover:bg-white/10 hover:pl-5 hover:text-white active:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">About</a>
          </nav>
          <div className="flex flex-col">
            <b className="mb-2 text-sm uppercase tracking-[0.2em] text-white">Where we are</b>
            <span className="flex min-h-11 items-center">Port Harcourt</span>
            <span className="flex min-h-11 items-center">Delta</span>
            <span className="flex min-h-11 items-center">Ekiti</span>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className={`${INNER} flex flex-col items-center justify-between gap-1 py-3 text-sm text-white/60 sm:flex-row`}>
            <p>{BRAND_TAGLINE} <span aria-hidden="true">{BRAND_HEARTS}</span></p>
            <LegalLinks />
          </div>
          <LegalHost />
        </div>
      </footer>

    </main>
  );
}
