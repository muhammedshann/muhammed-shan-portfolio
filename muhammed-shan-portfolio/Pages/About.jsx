import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import Header from '../src/Components/Header';
import Footer from '../src/Components/Footer';
import Skills from '../src/Components/Skills';
import Image from '../src/assets/MuhammedShanAbout.jpeg';


const MotionDiv = motion.div;

/* ─── Animated wrapper ───────────────────────────────────────── */
const FadeUp = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  return (
    <MotionDiv
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionDiv>
  );
};

/* ─── Mindset Data ───────────────────────────────────────────── */
const mindsetItems = [
  {
    num: '01',
    title: 'Understand the workflow',
    body: 'I talk to the people who will use the product and learn which task they need help with.',
  },
  {
    num: '02',
    title: 'Build a working version',
    body: 'I build the core workflow so the team can try it early.',
  },
  {
    num: '03',
    title: 'Test with users',
    body: 'I watch where users get stuck and use their feedback to decide what to change.',
  },
  {
    num: '04',
    title: 'Launch and document',
    body: 'I deploy the release and document how to run and maintain it.',
  },
];

/* ─── About Page ─────────────────────────────────────────────── */
const AboutPage = () => {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden text-[#a1a1a1] selection:bg-white selection:text-black font-sans antialiased"
    >
      <Header />

      <main className="mx-auto mt-10 w-full max-w-5xl flex-grow px-6 pb-6 md:mt-14">

        {/* ───────── Hero Row ───────── */}
        <FadeUp>
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-10">
            {/* Image — compact circle */}
            <div className="group relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] shadow-lg shadow-blue-500/10 sm:h-32 sm:w-32">
              <img
                src={Image}
                alt="Muhammed Shan"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
              />
            </div>

            {/* Heading block */}
            <div>
              <h1 className="text-[28px] font-bold leading-tight text-white md:text-[36px]">
                About Muhammed Shan<span className="text-blue-500">.</span>
              </h1>
              <p className="mt-1 text-[13px] font-medium text-white/30">
                Software Developer · Forward-Deployed Engineer · Product Developer
              </p>
              {/* Status pill */}
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.025] px-3 py-1">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                </span>
                <span className="text-[11px] font-medium tracking-wide text-white/40">
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* ───────── Thin divider ───────── */}
        <div className="my-6 h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.04] to-transparent md:my-8" />

        {/* ───────── Intro Text ───────── */}
        <FadeUp>
          <section className="max-w-2xl">
            <p className="text-[17px] font-light leading-[1.7] text-white/90 md:text-[19px]">
              I build web and mobile products and work directly with teams to fit the software into how they work.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/40 md:text-[15px]">
              I start by understanding the workflow. Then I help choose what to build, connect it to the tools people already use, and improve it with feedback.
            </p>
          </section>
        </FadeUp>

        {/* ───────── Quick Facts ───────── */}
        <FadeUp>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4 md:mt-8">
            {[
              ['Based in', 'India'],
              ['Focus', 'Full Stack Development'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">{label}</p>
                <p className="mt-0.5 text-[13px] font-medium text-white/55">{value}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* ───────── Mindset & Approach ───────── */}
        <div className="mt-10 md:mt-12">
          <FadeUp>
            <div className="mb-8 flex items-center gap-4">
              <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-400">
                How I Work
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-blue-500/15 to-transparent" />
            </div>
          </FadeUp>

          {/* ── Compact numbered list ── */}
          <div className="space-y-px">
            {mindsetItems.map((item, i) => (
              <FadeUp key={item.num} delay={i * 0.06}>
                <div className="group relative flex gap-5 rounded-xl px-4 py-5 transition-colors duration-300 hover:bg-white/[0.02] sm:gap-6 sm:px-5 sm:py-6">
                  {/* Number */}
                  <span className="mt-0.5 shrink-0 text-[11px] font-bold tabular-nums tracking-wider text-white/15 transition-colors group-hover:text-blue-500/50">
                    {item.num}
                  </span>

                  {/* Vertical accent line */}
                  <div className="relative mt-0.5 w-px shrink-0 self-stretch bg-white/[0.05] transition-colors group-hover:bg-blue-500/20">
                    <span className="absolute left-0 top-0 h-3 w-px bg-blue-500/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>

                  {/* Content */}
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-semibold text-white/80 transition-colors group-hover:text-white sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/30 sm:text-[14px]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-12">
          <div className="dark">
            <Skills />
          </div>
        </div>

        <div className="h-8 md:h-12" />
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
