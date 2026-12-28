import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingCart, Sparkles, Star } from 'lucide-react';
import PouchMockup from './PouchMockup';
import TiltCard3D from './ui/TiltCard3D';
import { CATALOG_FALLBACK } from '../data/catalogFallback';
import { formatPrice } from '../lib/config';
import { useCart } from '../store/cartStore';
import { flyToCart } from '../store/flightStore';

const NUT_CALLOUTS = [
  { label: 'Broken Cashews', sub: 'Slow dry-roasted crunch', pos: 'lg:left-[3%] lg:top-[38%] xl:left-[5%]' },
  { label: 'Pumpkin Seeds', sub: 'Zinc & plant protein', pos: 'lg:right-[3%] lg:top-[38%] xl:right-[5%]' },
  { label: '0% Frying Oil', sub: 'No palm oil, ever', pos: 'lg:left-[5%] lg:bottom-[15%] xl:left-[7%]' },
  { label: 'Pepper & Flax', sub: 'Warm spice & fibre', pos: 'lg:right-[5%] lg:bottom-[15%] xl:right-[7%]' },
];

const LADDU_CALLOUTS = [
  { label: 'Soft Dates Only', sub: 'No added refined sugar', pos: 'lg:left-[3%] lg:top-[38%] xl:left-[5%]' },
  { label: 'Almond & Pistachio', sub: 'Crisp real nut chunks', pos: 'lg:right-[3%] lg:top-[38%] xl:right-[5%]' },
  { label: 'Flax & Sesame', sub: 'Daily natural fibre', pos: 'lg:left-[5%] lg:bottom-[15%] xl:left-[7%]' },
  { label: 'Hand-Rolled Fresh', sub: 'Small-batch kitchen', pos: 'lg:right-[5%] lg:bottom-[15%] xl:right-[7%]' },
];

const SPOTLIGHT = CATALOG_FALLBACK[0];

// Single unified responsive pinned 3D scroll film (identical experience on mobile, tablet & desktop).
// Uses true alpha-transparent PNG cutouts (zero boxes, zero seam) + GPU 3D transforms.
export default function NutStory3D() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const addBtnRef = useRef(null);
  const add = useCart((s) => s.add);

  const [variantId, setVariantId] = useState(SPOTLIGHT.variants[0]._id);
  const [qty, setQty] = useState(1);
  const variant = SPOTLIGHT.variants.find((v) => v._id === variantId) || SPOTLIGHT.variants[0];

  const handleAdd = () => {
    add(SPOTLIGHT, variant, qty);
    flyToCart(addBtnRef.current);
  };

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  // Cross-fading scene opacities
  const scene1Opacity = useTransform(smooth, [0, 0.28, 0.37], [1, 1, 0]);
  const scene2Opacity = useTransform(smooth, [0.29, 0.38, 0.63, 0.72], [0, 1, 1, 0]);
  const scene3Opacity = useTransform(smooth, [0.64, 0.74, 1], [0, 1, 1]);

  // Smooth full-viewport color transition: Espresso -> Olive Sage -> Forest Dark
  const bgColor = useTransform(
    smooth,
    [0, 0.3, 0.42, 0.62, 0.74, 1],
    ['#1E120A', '#1E120A', '#6B824B', '#6B824B', '#14360F', '#14360F']
  );

  // Scene 1: 3D exploding broken cashews & seeds transforms
  const nutsScale = useTransform(smooth, [0, 0.36], [0.9, 1.12]);
  const nutsRotateX = useTransform(smooth, [0, 0.36], [14, -6]);
  const nutsRotateY = useTransform(smooth, [0, 0.36], [-10, 10]);
  const nutsRotateZ = useTransform(smooth, [0, 0.36], [-6, 6]);
  const nutsTitleY = useTransform(smooth, [0, 0.35], [8, -16]);

  // Scene 2: 3D cracked date laddu transforms
  const ladduScale = useTransform(smooth, [0.28, 0.5, 0.72], [0.86, 1.04, 1.14]);
  const ladduRotateX = useTransform(smooth, [0.28, 0.72], [10, -5]);
  const ladduRotateY = useTransform(smooth, [0.28, 0.72], [-14, 12]);
  const ladduTitleY = useTransform(smooth, [0.28, 0.7], [12, -14]);

  // Scene 3: Pouch & product panel entrance
  const pouchY = useTransform(smooth, [0.64, 0.86], [38, 0]);
  const pouchRotate = useTransform(smooth, [0.64, 0.9], [-9, -2]);
  const infoY = useTransform(smooth, [0.66, 0.9], [30, 0]);

  return (
    <section
      ref={trackRef}
      aria-label="3D Crunch Story"
      className="relative h-[320svh] w-full"
    >
      <motion.div
        style={{ backgroundColor: bgColor }}
        className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden text-cream"
      >
        {/* Top thin scroll-film progress bar directly below sticky 72px header */}
        <div className="pointer-events-none absolute inset-x-0 top-[72px] z-40 h-[3px] bg-white/10">
          <motion.div
            style={{ scaleX: smooth }}
            className="h-full origin-left bg-gradient-to-r from-[#F5C400] via-[#E8D5B5] to-[#6EE76E]"
          />
        </div>

        {/* Soft ambient radial cinema vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.38)_100%)]"
        />

        {/* Subtle glowing spotlight behind floating 3D objects */}
        <div
          aria-hidden
          className="pointer-events-none absolute h-[58vw] max-h-[460px] w-[58vw] max-w-[460px] rounded-full bg-[#F5C400]/10 blur-3xl"
        />

        {/* ================= SCENE 1 — CRUNCH (Transparent Cutout PNG) ================= */}
        <motion.div
          style={{ opacity: scene1Opacity, perspective: 1300 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 pb-10 pt-20 sm:px-8"
        >
          <motion.div
            style={reduce ? undefined : { y: nutsTitleY }}
            className="relative z-30 mb-3 text-center sm:mb-4"
          >
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.26em] text-[#F5C400] sm:text-xs">
              01 · Dry-Roasted · Zero Oil
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase leading-none tracking-[0.06em] !text-[#F5E9D3] sm:text-6xl xl:text-[82px]">
              CRUNCH
            </h2>
          </motion.div>

          {/* True transparent 3D floating broken cashews & seeds */}
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    scale: nutsScale,
                    rotateX: nutsRotateX,
                    rotateY: nutsRotateY,
                    rotateZ: nutsRotateZ,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative z-20 flex w-[92vw] max-w-[740px] items-center justify-center will-change-transform sm:w-[74vw] lg:w-[58vw]"
          >
            <motion.img
              src="/images/hero-nuts-burst.png"
              alt="Floating dry-roasted broken cashews, almonds, pumpkin seeds, flax seeds and black pepper"
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.6, ease: 'easeInOut' }}
              className="max-h-[42svh] w-full object-contain drop-shadow-[0_26px_38px_rgba(0,0,0,0.55)] sm:max-h-[48svh] lg:max-h-[54svh]"
            />
          </motion.div>

          {/* Callout pills: neat 2x2 grid below object on phone/tablet, outer corner badges on desktop */}
          <div className="relative z-30 mt-5 grid w-full max-w-md grid-cols-2 gap-2 lg:static lg:mt-0 lg:max-w-none lg:gap-0">
            {NUT_CALLOUTS.map((c) => (
              <div
                key={c.label}
                className={`rounded-xl border border-[#F5E9D3]/20 bg-[#1B100A]/80 px-3 py-2 text-center shadow-lg backdrop-blur-md lg:absolute lg:rounded-2xl lg:px-4 lg:py-2.5 lg:text-left ${c.pos}`}
              >
                <p className="font-display text-[11px] font-extrabold tracking-wide text-[#F5C400] sm:text-xs">
                  {c.label}
                </p>
                <p className="text-[10px] text-[#F5E9D3]/80 sm:text-[11px]">{c.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= SCENE 2 — THE GOOD STUFF (Transparent Cutout PNG) ================= */}
        <motion.div
          style={{ opacity: scene2Opacity, perspective: 1300 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 pb-10 pt-20 sm:px-8"
        >
          <motion.div
            style={reduce ? undefined : { y: ladduTitleY }}
            className="relative z-30 mb-3 text-center sm:mb-4"
          >
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.26em] text-[#F5C400] sm:text-xs">
              02 · Sweetened Only by Dates
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase leading-none tracking-[0.04em] !text-[#F5F2E4] sm:text-5xl xl:text-[74px]">
              THE GOOD STUFF
            </h2>
          </motion.div>

          {/* True transparent 3D floating split date laddu */}
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    scale: ladduScale,
                    rotateX: ladduRotateX,
                    rotateY: ladduRotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative z-20 flex w-[92vw] max-w-[700px] items-center justify-center will-change-transform sm:w-[74vw] lg:w-[56vw]"
          >
            <motion.img
              src="/images/hero-laddu-split.png"
              alt="Handcrafted date and dry fruit laddu split open mid-air with almonds, pistachios and seeds"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
              className="max-h-[42svh] w-full object-contain drop-shadow-[0_28px_42px_rgba(20,38,10,0.45)] sm:max-h-[48svh] lg:max-h-[54svh]"
            />
          </motion.div>

          <div className="relative z-30 mt-5 grid w-full max-w-md grid-cols-2 gap-2 lg:static lg:mt-0 lg:max-w-none lg:gap-0">
            {LADDU_CALLOUTS.map((c) => (
              <div
                key={c.label}
                className={`rounded-xl border border-white/25 bg-[#2A3A1B]/75 px-3 py-2 text-center shadow-lg backdrop-blur-md lg:absolute lg:rounded-2xl lg:px-4 lg:py-2.5 lg:text-left ${c.pos}`}
              >
                <p className="font-display text-[11px] font-extrabold tracking-wide text-[#F5C400] sm:text-xs">
                  {c.label}
                </p>
                <p className="text-[10px] text-white/85 sm:text-[11px]">{c.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= SCENE 3 — PACKED FRESH (Interactive 3D Pouch Stage) ================= */}
        <motion.div
          style={{ opacity: scene3Opacity }}
          className="absolute inset-0 z-30 flex items-center justify-center px-4 pb-10 pt-20 sm:px-8"
        >
          <div className="container-x grid max-w-5xl items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left / Top: 3D tilted standing pouch */}
            <motion.div
              style={reduce ? undefined : { y: pouchY, rotateZ: pouchRotate }}
              className="mx-auto w-[180px] sm:w-[240px] lg:col-span-6 lg:w-full lg:max-w-[350px]"
            >
              <TiltCard3D maxTilt={10} className="rounded-[1.75rem] lg:rounded-[2.25rem]">
                <div className="aspect-square overflow-hidden rounded-[1.75rem] border border-white/20 bg-white p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] lg:rounded-[2.25rem] lg:p-5">
                  <PouchMockup product={SPOTLIGHT} weightLabel={variant.label} />
                </div>
              </TiltCard3D>
            </motion.div>

            {/* Right / Bottom: Compact responsive conversion details */}
            <motion.div
              style={reduce ? undefined : { y: infoY }}
              className="text-center lg:col-span-6 lg:text-left"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C400] backdrop-blur sm:text-[11px]">
                <Sparkles className="h-3 w-3" />
                03 · Never Tasted Better
              </span>

              <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight !text-[#FDFBF7] sm:text-3xl lg:mt-4 lg:text-4xl xl:text-[44px]">
                {SPOTLIGHT.name}
              </h2>

              <div className="mt-2 flex items-center justify-center gap-2 text-[11px] text-white/80 lg:justify-start lg:text-xs">
                <span className="flex text-[#F5C400]" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span>Bestseller · Oil-free dry roast</span>
              </div>

              <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm lg:mx-0">
                {SPOTLIGHT.description}
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                {SPOTLIGHT.variants.map((v) => {
                  const selected = v._id === variantId;
                  return (
                    <button
                      key={v._id}
                      type="button"
                      onClick={() => setVariantId(v._id)}
                      className={`rounded-full px-3.5 py-1.5 font-display text-xs font-bold transition sm:px-4 sm:py-2 ${
                        selected
                          ? 'bg-[#F5C400] text-[#14360F] shadow'
                          : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {v.label} · {formatPrice(v.price)}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
                <span className="font-display text-2xl font-extrabold text-[#F5C400] sm:text-3xl">
                  {formatPrice(variant.price * qty)}
                </span>
                <span className="text-xs text-white/65">
                  ({variant.label} × {qty})
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <div className="inline-flex h-11 items-center rounded-full border border-white/25 bg-white/10 px-1 backdrop-blur">
                  <button
                    type="button"
                    onClick={() => setQty((n) => Math.max(1, n - 1))}
                    aria-label="Decrease quantity"
                    className="grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/15"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-7 text-center font-display text-sm font-bold text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((n) => Math.min(20, n + 1))}
                    aria-label="Increase quantity"
                    className="grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/15"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <motion.button
                  ref={addBtnRef}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAdd}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F5C400] px-6 font-display text-xs font-extrabold text-[#14360F] shadow-lift transition hover:bg-white sm:text-sm"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </motion.button>

                <Link
                  to="/shop"
                  className="hidden h-11 items-center gap-1.5 rounded-full border border-white/30 px-5 font-display text-xs font-bold text-white transition hover:bg-white/10 sm:inline-flex"
                >
                  All Pouches <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom scroll cue */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60 sm:text-[11px]">
          Scroll to explore 3D story ↓
        </div>
      </motion.div>
    </section>
  );
}
