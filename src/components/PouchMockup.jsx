import { imageSrc } from '../lib/api';

// Built-in HD food photography (560KB–900KB studio assets) mapped per product line.
const WINDOW_PHOTOS = {
  'pepper-cashew-and-pumpkin-seed': '/images/prod-pepper-cashew-pumpkin.jpg',
  'spicy-nuts-and-seeds-mixture': '/images/cat-roasted.jpg',
  'spicy-nuts-and-seeds-mix': '/images/cat-roasted.jpg',
  'black-raisins-and-flax-seeds': '/images/cat-seeds.jpg',
  'flaxseed-and-raisin-mix': '/images/cat-seeds.jpg',
  'whole-pepper-cashew': '/images/prod-pepper-cashew.jpg',
  'roasted-pepper-cashew': '/images/prod-pepper-cashew.jpg',
  'roasted-and-salted-peanut': '/images/gallery-roasting.jpg',
  'roasted-peanut': '/images/gallery-roasting.jpg',
  'peanuts-balls-with-raisins-and-dates': '/images/prod-peanut-laddu.jpg',
  'peanut-ball-and-seeds-laddu': '/images/prod-peanut-laddu.jpg',
  'green-gram-laddu': '/images/gallery-laddus.jpg',
  'greengram-laddu': '/images/gallery-laddus.jpg',
  'flax-seed-laddu': '/images/cat-laddu.jpg',
  'sprouted-dry-green-gram-mixture': '/images/cat-sprouted.jpg',
};

const CATEGORY_PHOTOS = {
  roasted: '/images/cat-roasted.jpg',
  laddu: '/images/cat-laddu.jpg',
  sprouted: '/images/cat-sprouted.jpg',
};

// Per-product packaging themes matching the user's real WhatsApp catalog packets:
// - Spicy snacks & raisins-flax packs use the frosted white stand-up zipper pouch
//   with clear lower viewing window and magenta-purple "Nature's Gift / Gut Health Foods" band.
// - Laddus & energy balls display full-bleed HD bowl photography just like the catalog.
const POUCH_STYLES = {
  'pepper-cashew-and-pumpkin-seed': {
    mode: 'pouch',
    backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
    headerBg: 'bg-white',
    titleLine1: 'PEPPER CASHEW',
    titleLine2: 'PUMPKIN SEEDS MIX',
    titleClass: 'text-[#1E5C22]',
    accentRing: 'ring-[#1E5C22]/30',
    bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
    sideBowl: false,
    callouts: false,
    windowAlt: 'Broken cashews & pumpkin seeds roasted in black pepper',
  },
  'spicy-nuts-and-seeds-mixture': {
    mode: 'pouch',
    backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
    headerBg: 'bg-gradient-to-b from-[#FFF8DC] via-[#FFFDF2] to-white',
    titleLine1: 'Spicy Nuts & Seeds',
    titleLine2: 'Mixture',
    titleClass: 'text-[#9A4B0A]',
    accentRing: 'ring-[#D4A00A]/50',
    bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
    sideBowl: false,
    callouts: true,
    windowAlt: 'Air-roasted peanut, pumpkin seeds & broken almond mixture',
  },
  'black-raisins-and-flax-seeds': {
    mode: 'pouch',
    backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
    headerBg: 'bg-gradient-to-b from-[#EEF5E9] to-white',
    titleLine1: 'FLAX SEEDS &',
    titleLine2: 'BLACK RAISINS',
    titleClass: 'text-[#2D5E2E]',
    accentRing: 'ring-[#4C7A42]/40',
    bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
    sideBowl: true,
    callouts: false,
    windowAlt: 'Black raisins, roasted flax seeds and white sesame',
  },
  'whole-pepper-cashew': {
    mode: 'pouch',
    backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
    headerBg: 'bg-white',
    titleLine1: 'WHOLE PEPPER',
    titleLine2: 'CASHEW',
    titleClass: 'text-[#1E5C22]',
    accentRing: 'ring-[#1E5C22]/30',
    bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
    sideBowl: false,
    callouts: false,
    windowAlt: 'Whole cashews dry-roasted with black pepper',
  },
  'roasted-and-salted-peanut': {
    mode: 'pouch',
    backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
    headerBg: 'bg-gradient-to-b from-[#FFF8DC] via-[#FFFDF2] to-white',
    titleLine1: 'ROASTED & SALTED',
    titleLine2: 'PEANUT',
    titleClass: 'text-[#9A4B0A]',
    accentRing: 'ring-[#D4A00A]/50',
    bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
    sideBowl: false,
    callouts: false,
    windowAlt: 'Oil-free dry-roasted and salted peanuts',
  },
  'flax-seed-laddu': {
    mode: 'bowl',
    bowlTint: 'bg-[#F8E7EA]',
    accentPill: 'bg-[#7B1FA2] text-white',
  },
  'green-gram-laddu': {
    mode: 'bowl',
    bowlTint: 'bg-[#F2F6EE]',
    accentPill: 'bg-[#2E7D32] text-white',
  },
  'peanuts-balls-with-raisins-and-dates': {
    mode: 'bowl',
    bowlTint: 'bg-[#F5EFE6]',
    accentPill: 'bg-[#5C3A21] text-white',
  },
};

const DEFAULT_POUCH_STYLE = {
  mode: 'pouch',
  backdrop: 'bg-gradient-to-br from-[#F7F1E8] via-[#F2E9DC] to-[#ECE0CE]',
  headerBg: 'bg-white',
  titleLine1: 'GUT HEALTH FOODS',
  titleLine2: 'ROASTED SNACK',
  titleClass: 'text-[#1E5C22]',
  accentRing: 'ring-[#1E5C22]/30',
  bandBg: 'from-[#8E24AA] via-[#7B1FA2] to-[#5E1278]',
  sideBowl: false,
  callouts: false,
};

const toSlug = (s = '') =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Renders the uploaded /admin photo first if present; otherwise displays product-matched
// HD packaging (frosted stand-up pouch with clear window & purple Nature's Gift band for
// snack pouches, or full-bleed HD bowl photography for laddus and energy balls).
export default function PouchMockup({ product, weightLabel, className = '', style }) {
  const uploaded = imageSrc(product.image);
  if (uploaded) {
    return (
      <img
        src={uploaded}
        alt={product.name}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain ${className}`}
        style={style}
        draggable={false}
      />
    );
  }

  const rawKey = product.slug || toSlug(product.name);
  const key = rawKey.replace(/-(100g|200g|500g|1kg)$/, '');
  const photo =
    WINDOW_PHOTOS[rawKey] || WINDOW_PHOTOS[key] || CATEGORY_PHOTOS[product.category] || '/images/cat-roasted.jpg';
  const theme = POUCH_STYLES[key] || (product.category === 'laddu' ? { mode: 'bowl', bowlTint: 'bg-[#F6F1E9]', accentPill: 'bg-[#2E7D32] text-white' } : DEFAULT_POUCH_STYLE);
  const label = weightLabel || product.variants?.[0]?.label || '100g';

  // Full-bleed HD ceramic bowl mode for Laddus & Energy Balls (matching WhatsApp catalog)
  if (theme.mode === 'bowl') {
    return (
      <div
        style={style}
        className={`relative h-full w-full overflow-hidden rounded-xl ${theme.bowlTint} ${className}`}
      >
        <img
          src={photo}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          draggable={false}
        />
        {/* Subtle bottom vignette for crisp badge readability */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
        />
        {/* Indian vegetarian mark (bottom-left) */}
        <span
          aria-hidden
          className="absolute bottom-2.5 left-2.5 grid h-4 w-4 place-items-center rounded-[2px] border border-[#1E6B27] bg-white/95 shadow-sm"
        >
          <span className="h-2 w-2 rounded-full bg-[#1E6B27]" />
        </span>
        {/* Crisp pack weight badge (bottom-right) */}
        <span
          className={`absolute bottom-2.5 right-2.5 rounded-full px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wide shadow-md ${theme.accentPill}`}
        >
          {label}
        </span>
      </div>
    );
  }

  // Real frosted-white stand-up zipper pouch mode with locked 5:7 natural proportions
  // over a softly blurred backdrop of that product's own HD nuts & seeds photo.
  return (
    <div
      style={style}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl p-3 sm:p-4 ${theme.backdrop} ${className}`}
    >
      {/* Matching nuts/seeds HD photo backdrop behind the pouch */}
      <img
        src={photo}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover blur-[3px] brightness-[1.06] saturate-[1.1]"
      />
      {/* Bright soft warm veil so the matching nuts stay visible while the pouch pops sharply */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[#F7F1E8]/55"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,252,247,0.45)_0%,rgba(242,233,220,0.12)_65%,rgba(60,36,15,0.18)_100%)]"
      />

      <div className="relative z-10 flex w-full max-w-[270px] items-center justify-center">
        {/* Subtle studio floor shadow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -bottom-2 h-3.5 w-[72%] rounded-full bg-black/18 blur-md ${
            theme.sideBowl ? 'left-[10%]' : 'left-1/2 -translate-x-1/2'
          }`}
        />

        {/* Stand-up frosted white zipper pouch locked to realistic 5:7 breadth:height */}
        <div
          className={`relative flex aspect-[5/7] w-[72%] max-h-full flex-col overflow-hidden rounded-t-[10px] rounded-b-[15px] border border-[#DCDCDC] bg-gradient-to-b from-[#F9F9F9] via-white to-[#F2F2F2] shadow-[0_18px_32px_-16px_rgba(30,20,40,0.38),inset_2px_0_6px_rgba(255,255,255,0.95),inset_-3px_0_8px_rgba(0,0,0,0.06)] ${
            theme.sideBowl ? '-ml-[10%]' : ''
          }`}
        >
          {/* Top heat-seal crimp + tear notches + zipper track */}
          <div className="relative h-[8%] w-full shrink-0 border-b border-[#DFDFDF] bg-gradient-to-b from-[#EFEFEF] via-[#F7F7F7] to-[#EAEAEA]">
            <span
              aria-hidden
              className="absolute left-0 top-[62%] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-inner"
            />
            <span
              aria-hidden
              className="absolute right-0 top-[62%] h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-inner"
            />
            <div className="absolute inset-x-2 bottom-[2px] h-[2px] rounded-full bg-[#CFCFCF]/90" />
          </div>

          {/* Printed front upper label matching actual packet */}
          <div className={`relative flex flex-1 flex-col items-center justify-center px-2 py-1.5 text-center ${theme.headerBg}`}>
            {/* Tiny green veg mark (top-left) */}
            <span
              aria-hidden
              className="absolute left-1.5 top-1.5 grid h-2.5 w-2.5 place-items-center border border-[#1E6B27] bg-white"
            >
              <span className="h-1 w-1 rounded-full bg-[#1E6B27]" />
            </span>

            {/* Tiny weight badge on top-right of label */}
            <span className="absolute right-1.5 top-1 rounded bg-[#7B1FA2]/10 px-1 py-[1px] font-display text-[6.5px] font-extrabold uppercase text-[#6A1B9A]">
              {label}
            </span>

            <p className={`mt-1 font-display text-[7px] font-black uppercase leading-[1.08] tracking-[0.06em] sm:text-[8px] ${theme.titleClass}`}>
              {theme.titleLine1}
            </p>
            <p className={`font-display text-[7px] font-extrabold uppercase leading-[1.08] tracking-[0.04em] sm:text-[8px] ${theme.titleClass}`}>
              {theme.titleLine2}
            </p>

            {/* Center mini dish photo with optional nutrition callout badges (Spicy Nuts packet) */}
            <div className="relative mt-1.5 flex w-full items-center justify-center gap-1">
              {theme.callouts && (
                <div className="flex flex-col items-end gap-[2px] text-[4.5px] font-extrabold uppercase leading-none text-[#7A3F06] sm:text-[5px]">
                  <span>PROTEIN</span>
                  <span>FIBRE</span>
                  <span>HEALTHY FAT</span>
                </div>
              )}

              <div className={`h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white bg-white shadow-sm ring-1 sm:h-12 sm:w-12 ${theme.accentRing}`}>
                <img
                  src={photo}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {theme.callouts && (
                <div className="flex flex-col items-start gap-[2px] text-[4.5px] font-extrabold uppercase leading-none text-[#7A3F06] sm:text-[5px]">
                  <span>MAGNESIUM</span>
                  <span>CALCIUM</span>
                  <span>VITAMIN E</span>
                </div>
              )}
            </div>
          </div>

          {/* Wide rectangular clear viewing window revealing the actual HD product texture */}
          <div className="relative mx-[4%] h-[33%] shrink-0 overflow-hidden rounded-[4px] border-y border-[#E2D9EC] bg-[#2D1F14] shadow-[inset_0_3px_7px_rgba(0,0,0,0.25)]">
            <img
              src={photo}
              alt={theme.windowAlt || product.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            {/* Subtle clear-plastic specular highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/10"
            />
          </div>

          {/* Signature magenta-purple bottom band: "Nature's Gift / Gut Health Foods" */}
          <div
            className={`relative flex h-[22%] shrink-0 flex-col items-center justify-center bg-gradient-to-b px-1.5 text-center text-white ${theme.bandBg}`}
          >
            <p className="font-serif text-[7px] italic leading-none text-white/90 sm:text-[8px]">
              Nature&apos;s Gift
            </p>
            <p className="mt-0.5 font-display text-[8px] font-extrabold leading-tight tracking-wide text-white sm:text-[9px]">
              Gut Health Foods
            </p>
            <span className="mt-1 rounded-full bg-white/20 px-2 py-[1px] font-display text-[6.5px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {label} · Oil-Free
            </span>
          </div>

          {/* Subtle vertical foil crease sheen on edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1.5 w-2 bg-gradient-to-r from-white/45 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-1.5 bg-gradient-to-l from-black/[0.06] to-transparent"
          />
        </div>

        {/* Tiny ceramic side bowl tucked at bottom-right (matching Black Raisins & Flax packet photo) */}
        {theme.sideBowl && (
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-1 right-[4%] h-[22%] w-[26%] overflow-hidden rounded-full border-2 border-[#E5D7C3] bg-[#5C4532] shadow-[0_8px_16px_-6px_rgba(40,25,15,0.5)]"
          >
            <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#3F2E21] to-transparent" />
          </div>
        )}
      </div>
    </div>
  );
}
