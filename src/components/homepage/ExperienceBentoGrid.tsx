import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CHAPTERS = [
  {
    num: '01',
    title: 'Farm Visits',
    meta: 'Half-day & full-day trails',
    to: '/farm-visits',
    image: IMAGES.farmOrchard,
    layout: 'default',
  },
  {
    num: '02',
    title: 'Farm Stays',
    meta: 'Stone & earth cottages',
    to: '/farm-stays',
    image: IMAGES.farmStayCottage,
    layout: 'wide',
  },
  {
    num: '03',
    title: 'Workshops & Learning',
    meta: 'Soil, compost & agroforestry',
    to: '/workshops',
    image: IMAGES.soilHands,
    layout: 'tall',
  },
  {
    num: '04',
    title: 'Schools & Colleges',
    meta: 'Curriculum field days',
    to: '/schools-colleges',
    image: IMAGES.schoolGarden,
    layout: 'wide',
  },
  {
    num: '05',
    title: 'Corporate Experiences',
    meta: 'Retreats & watershed routing',
    to: '/corporate-groups',
    image: IMAGES.watershedHills,
    layout: 'default',
  },
  {
    num: '06',
    title: 'CSR Projects',
    meta: 'Community impact & restoration',
    to: '/csr-projects',
    image: IMAGES.ricePaddies,
    layout: 'default',
  },
] as const;

export function ExperienceBentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from('.experience-bento__header', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.experience-bento__item', {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.experience-bento__grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      className="experience-bento"
      ref={sectionRef}
      aria-label="Experience Categories"
    >
      <div className="experience-bento__container">
        <header className="experience-bento__header">
          <div className="experience-bento__eyebrow">
            <span className="experience-bento__eyebrow-dot" aria-hidden="true" />
            <span>Ways to Experience</span>
          </div>
          <div className="experience-bento__header-row">
            <h2 className="experience-bento__heading">
              Six pathways into <em>living ecosystems</em>
            </h2>
            <p className="experience-bento__sub">
              From single-morning orchard walks to multi-month watershed restoration.
            </p>
          </div>
        </header>

        <div className="experience-bento__grid">
          {CHAPTERS.map((chap) => (
            <Link
              key={chap.to}
              to={chap.to}
              className={`experience-bento__item experience-bento__item--${chap.layout}`}
            >
              <div className="experience-bento__media">
                <SafeImage src={chap.image} alt={chap.title} />
              </div>

              <div className="experience-bento__scrim" aria-hidden="true" />

              <div className="experience-bento__top">
                <span className="experience-bento__num">{chap.num}</span>
                <span className="experience-bento__arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="experience-bento__content">
                <h3 className="experience-bento__title">{chap.title}</h3>
                <span className="experience-bento__meta">{chap.meta}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}