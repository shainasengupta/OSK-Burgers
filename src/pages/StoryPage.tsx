import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  ORIGIN_MILESTONES,
  SMASH_TECHNIQUE_STEPS,
  TESTIMONIALS,
} from '../data/oskData';
import type { PageRoute } from '../components/Navbar';

interface StoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function StoryPage({ onNavigate }: StoryPageProps) {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
            OSK Food &amp; Technology Pvt. Ltd.
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-[#161210] sm:text-6xl text-balance">
            Born In A Guwahati Cloud Kitchen. Built On The Griddle.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#574E46] sm:text-lg">
            Before OSK Burgers became a neighborhood hangout in Uzan Bazar and Zoo Road, it began
            in 2017 as <strong className="text-[#161210]">One Stop Kitchen</strong>—founded by
            Guwahati entrepreneur <strong className="text-[#161210]">Rahul Hazarika</strong> to
            bring honest, scratch-made food to a city short on gourmet delivery options.
          </p>
        </div>

        {/* Full-bleed Griddle Editorial Photo with Scroll Parallax */}
        <div
          ref={photoRef}
          className="mt-10 overflow-hidden rounded-2xl border-2 border-[#161210] bg-[#161210]"
        >
          <motion.img
            src={IMAGES.griddleCraft}
            alt="OSK Burgers chef smashing patty on high-heat cast-iron flat-top griddle"
            referrerPolicy="no-referrer"
            style={{ y: imageY, scale: 1.12 }}
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>

        {/* Origin Timeline */}
        <section className="mt-16 border-t-2 border-[#161210] pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
                The Journey
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#161210] sm:text-5xl">
                2 Orders To 100+ Daily
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#574E46]">
              Every patty, glaze, and house sauce is standardized at our central Guwahati prep hub
              before hitting the flat-top at either dine-in joint.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ORIGIN_MILESTONES.map((step, i) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[#E2D9CA] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#161210]"
              >
                <p className="tabular-nums font-display text-2xl font-bold text-[#C8321B]">
                  {step.year}
                </p>
                <h3 className="mt-2 font-sans text-base font-bold text-[#161210]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#574E46]">{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* The Smash Technique */}
        <section className="mt-16 border-t border-[#E2D9CA] pt-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
            Why It Crunches
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#161210] sm:text-5xl">
            The Three-Step Smash Method
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SMASH_TECHNIQUE_STEPS.map((item, i) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-[#E2D9CA] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#161210]"
              >
                <span className="tabular-nums font-display text-3xl font-bold text-[#C8321B]">
                  {item.index}.
                </span>
                <h3 className="mt-3 font-sans text-lg font-bold text-[#161210]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#574E46]">{item.summary}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Guwahati Diner Voices */}
        <section className="mt-16 border-t border-[#E2D9CA] pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
                Around Town
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#161210] sm:text-5xl">
                Guwahati Regulars
              </h2>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C8321B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A92713] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2D9CA] bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-[#161210]">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-[#E2D9CA] pt-4 text-xs">
                  <p className="font-bold text-[#161210]">{t.author}</p>
                  <p className="mt-0.5 text-[#574E46]">
                    {t.role} · {t.outlet}
                  </p>
                  <p className="mt-1 font-bold text-[#C8321B]">Ordered: {t.orderItem}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
