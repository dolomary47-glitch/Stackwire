import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ease = 'power3.out';

  /* ---------- Hero intro (homepage load) ---------- */

  const heroMasks = document.querySelectorAll<HTMLElement>('.hero__mask');
  if (heroMasks.length > 0) {
    const tl = gsap.timeline({ defaults: { ease, duration: 0.9 } });

    tl.from('.hero__line, .hero__accent', {
      yPercent: 120,
      duration: 1,
      stagger: 0.14,
    })
      .from(
        '.hero__support',
        { y: 26, opacity: 0, duration: 0.7 },
        '-=0.55',
      )
      .from(
        '.hero__trust, .hero__capture',
        { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
        '-=0.5',
      )
      .from(
        '.hero__float',
        { opacity: 0, duration: 0.9, stagger: 0.09 },
        '-=0.7',
      );
  }

  /* ---------- Scroll reveals ---------- */

  const revealOnce = (
    targets: string,
    y = 36,
    options: gsap.TweenVars = {},
  ) => {
    gsap.utils.toArray<HTMLElement>(targets).forEach((el) => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration: 0.9,
        ease,
        ...options,
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });
  };

  // Section headings everywhere (home, /news, topics, story, about).
  revealOnce('.section-heading, .topic__head, .about__head, .story__header');

  // SplitText word reveal on section titles for extra motion.
  document
    .querySelectorAll<HTMLElement>('.section-heading__title')
    .forEach((title) => {
      const split = new SplitText(title, { type: 'words' });
      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        ease,
        stagger: 0.05,
        scrollTrigger: {
          trigger: title,
          start: 'top 92%',
          once: true,
        },
      });
    });

  // Story cards — batched so grid rows cascade in together.
  ScrollTrigger.batch('.story-card', {
    start: 'top 94%',
    onEnter: (batch) =>
      gsap.from(batch, {
        y: 44,
        opacity: 0,
        duration: 0.85,
        ease,
        stagger: 0.09,
        overwrite: 'auto',
      }),
  });

  // Homepage sections.
  revealOnce('.featured__head');
  revealOnce('.featured__card', 48);

  const staggerReveal = (
    targets: string,
    trigger: string,
    y = 30,
    stagger = 0.12,
  ) => {
    gsap.from(targets, {
      y,
      opacity: 0,
      duration: 0.85,
      ease,
      stagger,
      scrollTrigger: { trigger, start: 'top 88%', once: true },
    });
  };

  staggerReveal('.newsletter__inner > *', '.newsletter__inner', 30, 0.12);
  staggerReveal('.about__section', '.about__wire', 30, 0.1);
  staggerReveal('.about__actions > *', '.about__actions', 24, 0.1);

  // Story page blocks.
  revealOnce('.story__why, .story__cover, .story__foot .story__block', 32);
  revealOnce('.story__body', 24);

  // Topic + about + news pages (story cards are covered by the batch above).
  revealOnce('.news-featured, .news-controls', 32);

  // Slow parallax drift on the latest-section glow.
  const glow = document.querySelector<HTMLElement>('.latest__glow');
  if (glow) {
    gsap.to(glow, {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: {
        trigger: '.latest',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  /* ---------- SVG wire covers ---------- */

  document.querySelectorAll<SVGSVGElement>('.cover-fallback').forEach((svg) => {
    const lines = Array.from(svg.querySelectorAll('line'));
    const circles = Array.from(svg.querySelectorAll('circle'));
    if (lines.length === 0 && circles.length === 0) return;

    lines.forEach((line) => {
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    });

    circles.forEach((circle) => {
      const cx = circle.getAttribute('cx') ?? '0';
      const cy = circle.getAttribute('cy') ?? '0';
      gsap.set(circle, { svgOrigin: `${cx} ${cy}`, scale: 0 });
    });

    if (lines.length > 0) {
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: 1,
        ease: 'power2.inOut',
        stagger: 0.07,
        scrollTrigger: { trigger: svg, start: 'top 94%', once: true },
      });
    }

    if (circles.length > 0) {
      gsap.to(circles, {
        scale: 1,
        duration: 0.7,
        ease: 'back.out(2.2)',
        stagger: 0.06,
        scrollTrigger: { trigger: svg, start: 'top 94%', once: true },
      });
    }
  });

  // Recalculate triggers once webfonts/images settle.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
