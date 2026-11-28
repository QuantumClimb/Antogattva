import React, { useState } from 'react';
import {
  HeartPulse,
  BookOpen,
  Scale,
  Leaf,
  Landmark,
  ShieldCheck,
  Trophy,
  Briefcase,
  Sprout,
  Flower2,
  HandHeart,
  ChevronLeft,
  ChevronRight,
  Send,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  NGO_CONFIG,
  IMAGES,
  CORE_OBJECTIVES,
  FOUNDER_MILESTONES,
  LEADERSHIP_PROFILES,
  CREDIBILITY_HIGHLIGHTS,
  LeadershipCategory,
  ObjectiveItem,
  CredibilityItem,
} from '../data/ngoData';
import { SmartImage } from '../components/SmartImage';
import { InfoModal } from '../components/InfoModal';
import { AppRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (route: AppRoute, sectionId?: string, causeTitle?: string) => void;
}

const LEADERSHIP_TABS: LeadershipCategory[] = [
  'Founders',
  'Trustees',
  'Mentors',
  'Team',
];

function ObjectiveIcon({
  name,
  color,
  isActive,
}: {
  name: ObjectiveItem['iconName'];
  color: string;
  isActive: boolean;
}) {
  const props = {
    className: 'w-7 h-7 transition-colors duration-200',
    style: { color: isActive ? '#FFFFFF' : color },
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'HeartPulse':
      return <HeartPulse {...props} />;
    case 'BookOpen':
      return <BookOpen {...props} />;
    case 'Scale':
      return <Scale {...props} />;
    case 'Leaf':
      return <Leaf {...props} />;
    case 'Landmark':
      return <Landmark {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'Trophy':
      return <Trophy {...props} />;
    case 'Briefcase':
      return <Briefcase {...props} />;
    case 'Sprout':
      return <Sprout {...props} />;
    case 'Flower2':
      return <Flower2 {...props} />;
    case 'HandHeart':
      return <HandHeart {...props} />;
  }
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<string>(
    CORE_OBJECTIVES[0].id
  );
  const [milestoneIndex, setMilestoneIndex] = useState(0);
  const [activeLeaderTab, setActiveLeaderTab] =
    useState<LeadershipCategory>('Founders');
  const [activeCredibility, setActiveCredibility] =
    useState<CredibilityItem | null>(null);

  // Newsletter state
  const [subName, setSubName] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [subMessage, setSubMessage] = useState('');

  const topObjectives = CORE_OBJECTIVES.filter((o) => o.row === 'top');
  const bottomObjectives = CORE_OBJECTIVES.filter((o) => o.row === 'bottom');
  const selectedObjective =
    CORE_OBJECTIVES.find((o) => o.id === selectedObjectiveId) || CORE_OBJECTIVES[0];

  const currentMilestone = FOUNDER_MILESTONES[milestoneIndex];
  const filteredLeaders = LEADERSHIP_PROFILES.filter(
    (p) => p.category === activeLeaderTab
  );

  const handlePrevMilestone = () => {
    setMilestoneIndex((prev) =>
      prev === 0 ? FOUNDER_MILESTONES.length - 1 : prev - 1
    );
  };

  const handleNextMilestone = () => {
    setMilestoneIndex((prev) =>
      prev === FOUNDER_MILESTONES.length - 1 ? 0 : prev + 1
    );
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim() || subName.trim().length < 2) {
      setSubStatus('error');
      setSubMessage('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subEmail.trim())) {
      setSubStatus('error');
      setSubMessage('Please enter a valid email address.');
      return;
    }
    setSubStatus('success');
    setSubMessage(
      `Thank you, ${subName.trim()}. You are now subscribed to field updates from ${NGO_CONFIG.name}.`
    );
    setSubName('');
    setSubEmail('');
  };

  return (
    <div>
      {/* =====================================================================
          1. HERO BANNER — Full-width photo + Organic Coral Curved Wave Overlay
         ===================================================================== */}
      <section className="relative w-full overflow-hidden bg-[#EA6A54]">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex flex-col lg:flex-row">
          {/* Background / Left Full-Bleed Authentic Community Photo */}
          <div className="relative w-full h-[300px] sm:h-[380px] lg:h-auto lg:absolute lg:inset-y-0 lg:left-0 lg:w-[64%] overflow-hidden">
            <SmartImage
              src={IMAGES.hero}
              alt="Rural Indian women artisans and village children gathered in morning sunlight"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            <div
              className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/10"
              aria-hidden="true"
            />
          </div>

          {/* Mobile Curved Top Wave Transition */}
          <div className="relative -mt-10 z-10 lg:hidden w-full leading-none">
            <svg
              viewBox="0 0 1440 90"
              preserveAspectRatio="none"
              className="w-full h-11 block"
              aria-hidden="true"
            >
              <path
                d="M0,45 C360,95 960,0 1440,55 L1440,90 L0,90 Z"
                fill="#EA6A54"
              />
            </svg>
          </div>

          {/* Desktop Organic Curved Coral Wave Overlay on the Right Side */}
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-[56%] pointer-events-none z-10"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 760 600"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M155,0 C75,140 20,245 78,395 C115,490 95,555 58,600 L760,600 L760,0 Z"
                fill="#EA6A54"
              />
            </svg>
          </div>

          {/* Hero Typography Content on the Coral Wave */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end py-10 lg:py-20">
            <div className="w-full lg:w-[46%] lg:pl-8 text-white">
              <p className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white/90 mb-3">
                EMPOWERING COMMUNITIES
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-white">
                {NGO_CONFIG.tagline}
              </h1>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-white/95 max-w-lg">
                {NGO_CONFIG.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/donate"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/donate');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white text-[#D55540] hover:bg-[#F7F7F7] font-display text-sm font-bold tracking-wide transition-colors"
                >
                  Support Our Mission
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#objectives"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'objectives');
                  }}
                  className="inline-flex items-center px-4 py-3 text-sm font-semibold text-white hover:text-white/85 underline underline-offset-4 transition-colors"
                >
                  Explore 11 Objectives
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WE BELIEVE / MISSION & IMPACT STAT (White Background)
         ===================================================================== */}
      <section id="about" className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Mission Prose */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333]">
                WE BELIEVE
              </h2>
              <div className="w-12 h-1 bg-[#EA6A54] mt-3 mb-6" aria-hidden="true" />
              <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#4A4A4A]">
                <p>
                  Lasting transformation across India begins when rural families, women’s collectives, craftspeople, elders, and veterans are trusted as co-architects of their own future. Rather than isolated relief, we invest in interconnected local institutions that stay vibrant long after a project concludes.
                </p>
                <p>
                  From eradicating childhood malnutrition and strengthening village classrooms to reviving heritage handlooms, natural farming, traditional wellness, and rural athletics, every initiative is anchored in community ownership and measurable accountability.
                </p>
                <p>
                  When a village secures clean water, quality learning, dignified employment, and compassionate healthcare together, generational poverty gives way to enduring self-reliance.
                </p>
              </div>
            </div>

            {/* Right Column: Authentic Field Photograph */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden bg-[#F7F7F7]">
                <SmartImage
                  src={IMAGES.mission}
                  alt="Indian rural schoolchildren studying joyfully with their teacher in a sunlit village classroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Centered Bold Impact Stat in Coral */}
          <div className="mt-16 pt-14 border-t border-neutral-200/80 text-center max-w-3xl mx-auto">
            <p className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#EA6A54] tabular-nums">
              {NGO_CONFIG.impactStat}
            </p>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#555555]">
              {NGO_CONFIG.impactSummary}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR CORE OBJECTIVES (Light Gray #F7F7F7 Background)
             Symmetric 6 top + dashed divider + 5 centered bottom (11 total)
         ===================================================================== */}
      <section
        id="objectives"
        className="bg-[#F7F7F7] py-16 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333]">
              OUR CORE OBJECTIVES
            </h2>
            <div className="w-12 h-1 bg-[#49B675] mx-auto mt-3 mb-4" aria-hidden="true" />
            <p className="text-[15px] leading-relaxed text-[#555555]">
              Eleven interconnected grassroots pillars guiding our work across rural and underserved communities. Select any objective to view field reach.
            </p>
          </div>

          {/* Top Section: 6 Circular Outline Icon Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
            {topObjectives.map((obj) => {
              const isSelected = selectedObjectiveId === obj.id;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => setSelectedObjectiveId(obj.id)}
                  onMouseEnter={() => setSelectedObjectiveId(obj.id)}
                  aria-pressed={isSelected}
                  className={`group text-center rounded-lg p-5 transition-all duration-200 cursor-pointer flex flex-col items-center bg-white border ${
                    isSelected
                      ? 'border-[#EA6A54] shadow-md -translate-y-0.5'
                      : 'border-neutral-200/90 hover:border-neutral-300 hover:shadow-sm'
                  }`}
                >
                  <div
                    className="w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors duration-200 shrink-0"
                    style={{
                      borderColor: obj.accentColor,
                      backgroundColor: isSelected ? obj.accentColor : '#FFFFFF',
                    }}
                  >
                    <ObjectiveIcon
                      name={obj.iconName}
                      color={obj.accentColor}
                      isActive={isSelected}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-bold text-[#333333] leading-snug">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A]">
                    {obj.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Centered Horizontal Dashed Divider */}
          <div className="my-10 sm:my-12 flex items-center justify-center gap-4">
            <div
              className="flex-1 border-t-2 border-dashed border-neutral-300"
              aria-hidden="true"
            />
            <span className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#EA6A54] text-center px-2 shrink-0">
              TOGETHER WE EMPOWER INDIA
            </span>
            <div
              className="flex-1 border-t-2 border-dashed border-neutral-300"
              aria-hidden="true"
            />
          </div>

          {/* Bottom Section: 5 Centered Circular Outline Icon Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 xl:max-w-[1080px] mx-auto">
            {bottomObjectives.map((obj) => {
              const isSelected = selectedObjectiveId === obj.id;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => setSelectedObjectiveId(obj.id)}
                  onMouseEnter={() => setSelectedObjectiveId(obj.id)}
                  aria-pressed={isSelected}
                  className={`group text-center rounded-lg p-5 transition-all duration-200 cursor-pointer flex flex-col items-center bg-white border ${
                    isSelected
                      ? 'border-[#49B675] shadow-md -translate-y-0.5'
                      : 'border-neutral-200/90 hover:border-neutral-300 hover:shadow-sm'
                  }`}
                >
                  <div
                    className="w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors duration-200 shrink-0"
                    style={{
                      borderColor: obj.accentColor,
                      backgroundColor: isSelected ? obj.accentColor : '#FFFFFF',
                    }}
                  >
                    <ObjectiveIcon
                      name={obj.iconName}
                      color={obj.accentColor}
                      isActive={isSelected}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-bold text-[#333333] leading-snug">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A5A5A]">
                    {obj.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Objective Spotlight Bar */}
          <div
            className="mt-10 bg-white rounded-lg border border-neutral-200 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
            aria-live="polite"
          >
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
                <span className="text-[#EA6A54]">
                  Objective {selectedObjective.number} of 11
                </span>
                <span aria-hidden="true">·</span>
                <span>Active Grassroots Programme</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#333333]">
                {selectedObjective.title}
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">
                {selectedObjective.impactHighlight}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/donate', undefined, selectedObjective.title)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white font-display text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Fund This Objective
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR ETHOS & VALUES (White Background)
         ===================================================================== */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Candid Community Collaboration Photo */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-lg overflow-hidden bg-[#F7F7F7]">
                <SmartImage
                  src={IMAGES.ethos}
                  alt="Indian women artisans collaborating at a traditional wooden handloom in a sunlit village cooperative"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Ethos & Values Copy */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333]">
                OUR ETHOS AND VALUES
              </h2>
              <div className="w-12 h-1 bg-[#49B675] mt-3 mb-6" aria-hidden="true" />
              <p className="text-[15px] sm:text-base leading-[1.75] text-[#4A4A4A] mb-6">
                Every programme we design rests on four non-negotiable principles that keep our field teams humble, transparent, and deeply accountable to the people we serve.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
                {[
                  {
                    title: 'Dignity First',
                    desc: 'We treat every artisan, student, elder, and veteran as an equal partner—never as a passive recipient.',
                  },
                  {
                    title: 'Grassroots Partnership',
                    desc: 'Village committees, self-help groups, and local teachers co-design and lead local operations.',
                  },
                  {
                    title: 'Radical Transparency',
                    desc: 'Open audited financials, 80G accountability, and direct traceability from contribution to field outcome.',
                  },
                  {
                    title: 'Inclusive Growth',
                    desc: 'Prioritising women, widows, differently abled citizens, senior citizens, and marginalised communities.',
                  },
                ].map((val) => (
                  <div key={val.title} className="pt-3 border-t border-neutral-200">
                    <dt className="font-display text-sm font-bold text-[#333333]">
                      {val.title}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                      {val.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OUR STORY / FOUNDER'S VISION (Light Gray #F7F7F7 Background)
         ===================================================================== */}
      <section
        id="story"
        className="bg-[#F7F7F7] py-16 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333]">
              OUR STORY
            </h2>
            <div className="w-12 h-1 bg-[#EA6A54] mx-auto mt-3" aria-hidden="true" />
          </div>

          {/* Editorial Block with Subtle Previous/Next Slider Arrows */}
          <div className="relative bg-white rounded-lg border border-neutral-200/90 px-6 py-10 sm:px-12 sm:py-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
              <div>
                <p className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#49B675]">
                  OUR FOUNDER&apos;S VISION
                </p>
                <div className="mt-1 flex items-center gap-2 text-xs text-neutral-500">
                  <span className="font-semibold text-[#EA6A54] tabular-nums">
                    {currentMilestone.year}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentMilestone.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {milestoneIndex + 1} / {FOUNDER_MILESTONES.length}
                  </span>
                </div>
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevMilestone}
                  aria-label="Previous milestone"
                  className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-[#333333] hover:border-[#EA6A54] hover:text-[#EA6A54] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMilestone}
                  aria-label="Next milestone"
                  className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-[#333333] hover:border-[#EA6A54] hover:text-[#EA6A54] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-6" aria-live="polite">
              <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#333333] leading-snug">
                {currentMilestone.heading}
              </h3>
              <p className="text-[15px] sm:text-base leading-[1.8] text-[#4A4A4A] max-w-3xl">
                {currentMilestone.body}
              </p>

              {/* Editorial Pull Quote (clean top/bottom hairline rules, no thick left bar) */}
              <blockquote className="py-5 border-y border-neutral-200/80 my-2">
                <p className="text-base sm:text-lg italic text-[#333333] leading-relaxed">
                  &ldquo;{currentMilestone.quote}&rdquo;
                </p>
                <footer className="mt-2.5 text-xs font-semibold text-[#EA6A54]">
                  — {currentMilestone.attribution}
                </footer>
              </blockquote>
            </div>

            {/* Milestone Year Selector Row */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {FOUNDER_MILESTONES.map((ms, idx) => (
                <button
                  key={ms.year}
                  type="button"
                  onClick={() => setMilestoneIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-display font-bold transition-colors cursor-pointer tabular-nums ${
                    idx === milestoneIndex
                      ? 'bg-[#EA6A54] text-white'
                      : 'bg-[#F7F7F7] text-[#555555] hover:bg-neutral-200/80'
                  }`}
                >
                  {ms.year}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. LEADERSHIP SECTION (White Background)
             Solid green active / coral inactive tabs + Portrait Cards
         ===================================================================== */}
      <section
        id="leadership"
        className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#333333]">
              LEADERSHIP
            </h2>
            <div className="w-12 h-1 bg-[#EA6A54] mx-auto mt-3" aria-hidden="true" />
          </div>

          {/* Interactive Horizontal Category Tabs: Green Active / Coral Inactive */}
          <div
            role="tablist"
            aria-label="Leadership categories"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-3xl mx-auto mb-12"
          >
            {LEADERSHIP_TABS.map((tab) => {
              const isActive = activeLeaderTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLeaderTab(tab)}
                  className={`py-3 px-4 rounded-sm font-display text-sm font-bold tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#49B675] text-white shadow-sm'
                      : 'bg-[#EA6A54] hover:bg-[#D55540] text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Clean Square Portrait Cards */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {filteredLeaders.map((leader) => (
              <article
                key={leader.id}
                className="bg-white border border-neutral-200/80 rounded-lg overflow-hidden transition-shadow duration-200 hover:shadow-md flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#F7F7F7]">
                  <SmartImage
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-[#EA6A54]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#333333]">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#555555] flex-1">
                    {leader.bio}
                  </p>
                  <p className="mt-4 pt-3 border-t border-neutral-100 text-xs text-neutral-500">
                    {leader.location} · {leader.category}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. CREDIBILITY & HIGHLIGHTS GRID (Light Gray #F7F7F7 Background)
             4 columns separated by subtle vertical divider lines
         ===================================================================== */}
      <section className="bg-[#F7F7F7] py-16 sm:py-20 border-t border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-neutral-300/80">
            {CREDIBILITY_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="py-8 md:py-6 lg:py-2 md:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#333333] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setActiveCredibility(item)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-[#49B675] hover:bg-[#3A9C61] text-white font-display text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    READ MORE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. STAY CONNECTED / NEWSLETTER BANNER
             Full-width Indian landscape backdrop + dark scrim + inline form
         ===================================================================== */}
      <section
        id="contact"
        className="relative w-full py-20 sm:py-24 overflow-hidden scroll-mt-16"
      >
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.newsletter}
            alt="Golden-hour view of lush green terraced agricultural fields in rural India"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/70"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase">
            STAY CONNECTED
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
            Receive quarterly field reports, artisan stories, and transparent impact updates directly from our rural centres across India.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="mt-8 flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-2xl mx-auto"
          >
            <label htmlFor="newsletter-name" className="sr-only">
              Your Name
            </label>
            <input
              id="newsletter-name"
              type="text"
              value={subName}
              onChange={(e) => {
                setSubName(e.target.value);
                if (subStatus !== 'idle') setSubStatus('idle');
              }}
              placeholder="Name"
              className="flex-1 min-w-0 px-4 py-3.5 rounded-md bg-white text-[#333333] placeholder:text-neutral-500 text-sm border border-transparent focus:border-[#49B675]"
            />

            <label htmlFor="newsletter-email" className="sr-only">
              Your Email Address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={subEmail}
              onChange={(e) => {
                setSubEmail(e.target.value);
                if (subStatus !== 'idle') setSubStatus('idle');
              }}
              placeholder="Email"
              className="flex-1 min-w-0 px-4 py-3.5 rounded-md bg-white text-[#333333] placeholder:text-neutral-500 text-sm border border-transparent focus:border-[#49B675]"
            />

            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#49B675] hover:bg-[#3A9C61] text-white font-display text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="sm:hidden">Subscribe</span>
            </button>
          </form>

          {subStatus === 'error' && (
            <p
              role="alert"
              className="mt-3 text-sm font-medium text-[#FFD3CB]"
            >
              {subMessage}
            </p>
          )}
          {subStatus === 'success' && (
            <div
              role="status"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#49B675]/95 text-white text-sm font-medium"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{subMessage}</span>
            </div>
          )}
        </div>
      </section>

      {/* Credibility Detail Modal */}
      {activeCredibility && (
        <InfoModal
          title={activeCredibility.title}
          subtitle={activeCredibility.modalSubtitle}
          paragraphs={activeCredibility.details}
          keyFacts={activeCredibility.keyFacts}
          onClose={() => setActiveCredibility(null)}
          ctaLabel="Support Our Work"
          onCtaClick={() => {
            setActiveCredibility(null);
            onNavigate('/donate');
          }}
        />
      )}
    </div>
  );
}
