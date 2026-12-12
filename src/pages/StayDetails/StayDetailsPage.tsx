import {
  ArrowLeft,
  BedDouble,
  Check,
  Clock,
  Info,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getFarmStayBySlug } from '../../services/api';
import type { FarmStay } from '../../types';

function isFarmVerified(level?: string) {
  if (!level) return false;
  return /verified/i.test(level) && !/unverified|non-verified|pending/i.test(level);
}

export function StayDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [stay, setStay] = useState<FarmStay | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    void getFarmStayBySlug(slug).then((data) => {
      if (!active) return;
      setStay(data ?? null);
      setActivePhotoIndex(0);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f5ef] px-5 pt-28 pb-20 sm:px-8">
        <div className="mx-auto max-w-[1140px] animate-pulse space-y-6">
          <div className="h-5 w-48 rounded-lg bg-[#1b241d]/10" />
          <div className="h-10 w-2/3 rounded-xl bg-[#1b241d]/10" />
          <div className="h-[400px] w-full rounded-3xl bg-[#1b241d]/10" />
        </div>
      </div>
    );
  }

  if (!stay) {
    return (
      <div className="min-h-screen bg-[#f7f5ef] px-5 py-40 text-center text-[#1b241d]">
        <div className="mx-auto max-w-md space-y-4">
          <h1 className="font-serif text-3xl font-medium">Farm stay not found</h1>
          <p className="text-sm text-[#525e54]">
            The stay you are looking for may have moved or is currently out of season.
          </p>
          <Button to="/farm-stays">View All Farm Stays</Button>
        </div>
      </div>
    );
  }

  const gallery = stay.gallery?.length ? stay.gallery : [stay.coverImage].filter(Boolean);
  const mainPhoto = gallery[activePhotoIndex] ?? gallery[0];
  const verified = isFarmVerified(stay.verificationLevel);
  const shortPrice = stay.indicativeTariff.split('(')[0].trim();

  return (
    <div className="min-h-screen bg-[#f7f5ef] px-5 pt-24 pb-20 text-[#1b241d] sm:px-8 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-[1140px]">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Farm Stays', to: '/farm-stays' },
              { label: stay.title },
            ]}
          />
          <Link
            to="/farm-stays"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1b241d]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#2c4a34] shadow-xs transition hover:bg-[#2c4a34] hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Farm Stays</span>
          </Link>
        </div>

        {/* Title Header */}
        <header className="mb-8 border-b border-[#1b241d]/10 pb-7">
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
            {verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16241a] px-3.5 py-1 text-xs font-semibold text-[#9dc49e]">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Verified · Team Inspected</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0cb75]/25 px-3.5 py-1 text-xs font-semibold text-[#7a5812]">
                <Clock size={14} aria-hidden="true" />
                <span>Non-Verified · Pending Inspection</span>
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1b241d]/12 bg-white px-3 py-1 text-xs font-medium text-[#525e54]">
              <span>Manual Host Confirmation</span>
            </span>
          </div>

          <h1 className="mb-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#1b241d] sm:text-4xl lg:text-5xl">
            {stay.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#525e54]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-[#2c4a34]" aria-hidden="true" />
              <span>
                {stay.district}, {stay.region}
              </span>
            </span>
            <span aria-hidden="true">&middot;</span>
            <Link
              to={`/farms/${stay.farmSlug}`}
              className="border-b border-[#2c4a34]/40 font-semibold text-[#2c4a34] transition hover:border-[#2c4a34]"
            >
              Hosted by {stay.farmName}
            </Link>
          </div>
        </header>

        {/* Interactive Gallery */}
        {gallery.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-3.5 lg:grid-cols-[1.6fr_0.5fr]">
            <div className="relative aspect-[16/10] max-h-[450px] w-full overflow-hidden rounded-3xl bg-[#dcd6c6] shadow-xl shadow-[#1b241d]/10">
              {mainPhoto && (
                <div className="absolute inset-0">
                  <SafeImage
                    src={mainPhoto}
                    alt={`${stay.title} featured view`}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
              )}
              <span className="absolute right-4 bottom-4 z-10 rounded-full bg-[#111c14]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                {String(gallery.length).padStart(2, '0')}
              </span>
            </div>

            {gallery.length > 1 && (
              <div
                className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:content-start"
                role="list"
                aria-label="Stay gallery thumbnails"
              >
                {gallery.map((img, idx) => {
                  const isActive = idx === activePhotoIndex;
                  return (
                    <button
                      key={img + idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`relative aspect-[16/10] overflow-hidden rounded-2xl border-2 bg-[#dcd6c6] p-0 transition ${
                        isActive
                          ? '!border-[#2c4a34] opacity-100 shadow-md'
                          : '!border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="absolute inset-0">
                        <SafeImage
                          src={img}
                          alt={`${stay.title} photo ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Main Content + Sticky Booking Sidebar */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:gap-12">
          {/* Left Column */}
          <div className="flex flex-col gap-7">
            {/* Verification Status Notice */}
            <div
              className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                verified
                  ? 'border-[#2c4a34]/20 bg-[#2c4a34]/5 text-[#1b241d]'
                  : 'border-[#d9b25f]/40 bg-[#f0cb75]/15 text-[#1b241d]'
              }`}
            >
              {verified ? (
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#2c4a34]"
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  size={18}
                  className="mt-0.5 shrink-0 text-[#8a6416]"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-semibold">
                  {verified
                    ? 'Verified Farm Stay — Inspected by Our Field Team'
                    : 'Non-Verified Listing — Open for Booking, Pending Field Inspection'}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#525e54]">
                  {verified
                    ? 'Our team has visited this homestead in person to verify cottage standards, water/sanitation, and ecological practices.'
                    : 'This host has registered and is accepting date requests, while our field team’s on-site inspection is scheduled.'}
                </p>
              </div>
            </div>

            {/* Quick Facts Strip */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-2xl border border-[#1b241d]/10 bg-white p-4 shadow-xs">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2c4a34]/10 text-[#2c4a34]"
                  aria-hidden="true"
                >
                  <BedDouble size={18} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-wider text-[#525e54] uppercase">
                    Unit &amp; Capacity
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-[#1b241d]">
                    {stay.unitType} &middot; {stay.occupancy}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#1b241d]/10 bg-white p-4 shadow-xs">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2c4a34]/10 text-[#2c4a34]"
                  aria-hidden="true"
                >
                  <Utensils size={18} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-wider text-[#525e54] uppercase">
                    Meals
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-[#1b241d]">
                    {stay.meals}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#1b241d]/10 bg-white p-4 shadow-xs">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2c4a34]/10 text-[#2c4a34]"
                  aria-hidden="true"
                >
                  <Clock size={18} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-wider text-[#525e54] uppercase">
                    Check-in / Out
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-[#1b241d]">
                    {stay.checkIn} &ndash; {stay.checkOut}
                  </span>
                </div>
              </div>
            </div>

            {/* About the Stay */}
            <section
              aria-labelledby="stay-about-heading"
              className="rounded-2xl border border-[#1b241d]/10 bg-white p-6 shadow-xs"
            >
              <h2
                id="stay-about-heading"
                className="mb-3 font-serif text-2xl font-medium text-[#1b241d]"
              >
                About the Stay
              </h2>
              <p className="text-[15px] leading-relaxed text-[#525e54]">
                {stay.summary}
              </p>
            </section>

            {/* Amenities */}
            <section
              aria-labelledby="stay-amenities-heading"
              className="rounded-2xl border border-[#1b241d]/10 bg-white p-6 shadow-xs"
            >
              <h3
                id="stay-amenities-heading"
                className="mb-4 font-serif text-xl font-medium text-[#1b241d]"
              >
                Included Amenities
              </h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {stay.amenities.map((am) => (
                  <li
                    key={am}
                    className="flex items-center gap-2.5 text-sm text-[#1b241d]"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2c4a34]/10 text-[#2c4a34]"
                      aria-hidden="true"
                    >
                      <Check size={14} />
                    </span>
                    <span>{am}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* House Rules & Cancellation */}
            <section
              aria-labelledby="stay-rules-heading"
              className="rounded-2xl border border-[#1b241d]/10 bg-[#efeadd] p-6"
            >
              <h3
                id="stay-rules-heading"
                className="mb-3.5 font-serif text-xl font-medium text-[#1b241d]"
              >
                House Rules &amp; Cancellation Policy
              </h3>
              <ul className="mb-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#1b241d]">
                {stay.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <div className="flex items-start gap-2.5 rounded-xl border border-[#1b241d]/10 bg-white/75 p-4 text-[#2c4a34]">
                <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#525e54]">
                  <strong className="text-[#1b241d]">Cancellation:</strong>{' '}
                  {stay.cancellationSummary}
                </p>
              </div>
            </section>
          </div>

          {/* Sticky Enquiry Sidebar */}
          <aside className="lg:sticky lg:top-24" aria-label="Stay enquiry">
            <div className="overflow-hidden rounded-3xl border border-[#1b241d]/12 bg-white shadow-xl shadow-[#1b241d]/10">
              <div className="bg-gradient-to-br from-[#16241a] to-[#2c4a34] p-6 text-[#f7f5ef]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#9dc49e] uppercase">
                    Indicative Tariff
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    {verified ? 'Verified' : 'Pending Inspection'}
                  </span>
                </div>
                <div className="mt-1.5 font-serif text-2xl font-medium tabular-nums">
                  {shortPrice}
                </div>
                <span className="mt-1 block text-xs text-[#f7f5ef]/80">
                  {stay.indicativeTariff}
                </span>
              </div>

              <div className="p-6">
                <EnquiryForm
                  enquiryType="farm-stay"
                  referenceTitle={stay.title}
                  referenceSlug={stay.slug}
                  heading="Check Stay Dates"
                  subtitle="Share your preferred dates and group size—no account required."
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}