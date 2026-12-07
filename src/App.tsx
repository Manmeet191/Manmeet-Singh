import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import HelixRibbonHero, {
  type HelixProject,
} from '@/components/ui/helix-ribbon-hero';
import { BENCHMARK_METRICS } from './data/studioData';

interface FormState {
  ownerName: string;
  businessName: string;
  industry: string;
  contactInfo: string;
  notes: string;
}

interface FormErrors {
  ownerName?: string;
  businessName?: string;
  contactInfo?: string;
}

const CORE_CAPABILITIES = [
  {
    num: '01',
    title: 'Thumb-First Mobile Layouts',
    detail:
      'Tap-to-call phone numbers, hours, and directions sized cleanly for phones.',
  },
  {
    num: '02',
    title: 'Sub-Second 4G Speed',
    detail:
      'Lightweight static builds under 250 KB with zero bloated plugins.',
  },
  {
    num: '03',
    title: 'Google Business & Maps Sync',
    detail:
      'LocalBusiness schema and neighborhood service pages aligned with Maps.',
  },
  {
    num: '04',
    title: '7-Day Launch & Direct Edits',
    detail:
      'Live website preview delivered after a 50% deposit; reach out anytime for updates.',
  },
];

const HELIX_PROJECTS: HelixProject[] = [
  {
    src: '/src/assets/images/card_coffee_roastery_1796401060374.jpg',
    title: 'Common Grounds Roastery',
  },
  {
    src: '/src/assets/images/card_florist_shop_1796401060844.jpg',
    title: 'The Bloomery Florist',
  },
  {
    src: '/src/assets/images/card_bike_repair_1796401060817.jpg',
    title: 'Eastside Bike Shop',
  },
  {
    src: '/src/assets/images/card_vet_clinic_1796401060945.jpg',
    title: 'Westside Vet Clinic',
  },
  {
    src: '/src/assets/images/card_pizza_kitchen_1796401061402.jpg',
    title: "Albano's Wood-Fired",
  },
  {
    src: '/src/assets/images/card_home_remodel_1796401063325.jpg',
    title: 'Oak & Stone Remodel',
  },
  {
    src: '/src/assets/images/case_home_service_1796317962043.jpg',
    title: 'True North Services',
  },
  {
    src: '/src/assets/images/case_artisan_bakery_1796317962000.jpg',
    title: 'Flour & Stone Bakery',
  },
  {
    src: '/src/assets/images/case_local_clinic_1796317961986.jpg',
    title: 'The Grove Dental',
  },
  {
    src: '/src/assets/images/project_auto_shop_1796318191029.jpg',
    title: 'Westside Auto Works',
  },
  {
    src: '/src/assets/images/project_barber_studio_1796318192688.jpg',
    title: 'Modern Oak Barber',
  },
  {
    src: '/src/assets/images/project_fitness_gym_1796318194151.jpg',
    title: 'The Foundry Studio',
  },
];

export default function App() {

  const [formState, setFormState] = useState<FormState>({
    ownerName: '',
    businessName: '',
    industry: 'Home & Auto',
    contactInfo: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<FormState | null>(
    null
  );

  const businessInputRef = useRef<HTMLInputElement>(null);
  const contactSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title =
      'Mainstreet — Fast, Mobile-Friendly Websites for Local Businesses';
  }, []);

  const scrollToContact = (industryOverride?: string) => {
    if (industryOverride) {
      setSubmittedRequest(null);
      setFormState((prev) => ({
        ...prev,
        industry: industryOverride,
      }));
    }
    contactSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      businessInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const validateContactValue = (value: string) => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digitsOnly = trimmed.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 7 && digitsOnly.length <= 15;
    return isEmail || isPhone;
  };

  const stripLineBreaks = (value: string, maxLen: number) =>
    value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);

  const buildBookingMailtoUrl = (data: FormState) => {
    const cleanOwner = stripLineBreaks(data.ownerName, 100);
    const cleanBusiness = stripLineBreaks(data.businessName, 120);
    const cleanIndustry = stripLineBreaks(data.industry, 40);
    const cleanContact = stripLineBreaks(data.contactInfo, 120);
    const cleanNotes = stripLineBreaks(data.notes, 500);

    const subject = `Free Booking: ${cleanBusiness}`;
    const body = [
      `Name: ${cleanOwner}`,
      `Business: ${cleanBusiness}`,
      `Industry: ${cleanIndustry}`,
      `Contact: ${cleanContact}`,
      `Notes: ${cleanNotes || 'None'}`,
    ].join('\n');

    return `mailto:singhmanmeet7471@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const openMailAppSafely = (mailtoUrl: string) => {
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!formState.ownerName.trim()) {
      nextErrors.ownerName = 'Please enter your name.';
    }
    if (!formState.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    if (!formState.contactInfo.trim()) {
      nextErrors.contactInfo =
        'Please provide an email address or phone number.';
    } else if (!validateContactValue(formState.contactInfo)) {
      nextErrors.contactInfo =
        'Enter a valid email (e.g. name@business.com) or 10-digit phone number.';
    }

    setFormErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const submittedData: FormState = {
      ownerName: stripLineBreaks(formState.ownerName, 100),
      businessName: stripLineBreaks(formState.businessName, 120),
      industry: stripLineBreaks(formState.industry, 40),
      contactInfo: stripLineBreaks(formState.contactInfo, 120),
      notes: stripLineBreaks(formState.notes, 500),
    };

    openMailAppSafely(buildBookingMailtoUrl(submittedData));
    setSubmittedRequest(submittedData);
    setFormState({
      ownerName: '',
      businessName: '',
      industry: 'Home & Auto',
      contactInfo: '',
      notes: '',
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#f7f3ee] text-[#111110]">
      <main className="w-full">
        {/* Compact Pinned Helix Ribbon Hero Stage */}
        <HelixRibbonHero
          autoPlay
          screens={0.65}
          greeting="Hey, I am"
          name="Manmeet"
          portrait="/src/assets/images/hero_mobile_studio_1796318769724.jpg"
          portraitAlt="Smartphone displaying a fast mobile website in a sunlit design studio"
          projects={HELIX_PROJECTS}
          brand="Mainstreet"
          links={[
            { label: 'Services', href: '#services' },
            { label: 'Free Booking', href: '#contact' },
          ]}
          cta={{ label: 'Free Booking', href: '#contact' }}
          count=""
          bio="I build fast, mobile-friendly websites for local businesses."
          scrollHint="Scroll down"
          background="#d8140c"
          foreground="#f7f3ee"
          fontHref={null}
        />

        {/* Compact Below-Hero Sticky Header */}
        <header className="sticky top-0 z-30 bg-[#f7f3ee]/95 backdrop-blur-sm border-b border-[#111110]/15">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-8">
            <a
              href="#top"
              className="text-sm font-bold uppercase tracking-[0.04em] text-[#111110] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8120a] rounded"
            >
              Mainstreet
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-[0.04em] text-[#4a4843]"
            >
              <a
                href="#services"
                className="hover:text-[#111110] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Services
              </a>
              <a
                href="#contact"
                className="hover:text-[#111110] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Free Booking
              </a>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => scrollToContact()}
                className="px-4 py-2 text-xs font-bold uppercase tracking-[0.04em] text-[#f7f3ee] bg-[#c8120a] rounded-md hover:bg-[#a80f08] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8120a] focus-visible:ring-offset-2"
              >
                Free Booking
              </button>
            </div>
          </div>
        </header>

        {/* Compact Services & Speed Metrics Section */}
        <section
          id="services"
          className="max-w-6xl mx-auto px-6 py-14 lg:py-20 space-y-10"
        >
          {/* 4-Column Benchmark Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-lg border border-[#111110]/15 bg-white divide-y lg:divide-y-0 sm:divide-x divide-[#111110]/15">
            {BENCHMARK_METRICS.map((item) => (
              <div key={item.label} className="p-5">
                <p className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-[#c8120a] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#111110]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#59554e]">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight leading-[0.98] text-[#111110] [text-wrap:balance]">
                Built for local customers on phones
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4a4843] leading-relaxed">
                No slow templates or desktop clutter. Every website opens
                cleanly on cellular data and puts calling, booking, and maps
                one tap away.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CORE_CAPABILITIES.map((cap) => (
                <div
                  key={cap.num}
                  className="rounded-lg border border-[#111110]/15 bg-white p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#c8120a] tabular-nums">
                    {cap.num}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#111110]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4a4843] leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compact Free Booking Form Section */}
        <section
          id="contact"
          ref={contactSectionRef}
          className="border-t border-[#111110]/15 bg-white py-14 lg:py-20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight leading-[0.98] text-[#111110] [text-wrap:balance]">
                  Request your free booking
                </h2>
                <p className="text-sm sm:text-base text-[#4a4843] leading-relaxed">
                  Share your business name and services to book a free call. I
                  will reply quickly so we can plan a fast, mobile-friendly
                  website for your local business.
                </p>
                <div className="rounded-md border border-[#111110]/20 bg-[#f7f3ee] p-4 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#c8120a]">
                    Notice · Project Preview & Payment Policy
                  </p>
                  <p className="text-xs sm:text-sm text-[#111110] leading-relaxed">
                    Following your initial consultation, a 50% milestone deposit
                    is required to begin design and development. A live preview
                    of your website will be shared for your review and feedback
                    once the 50% payment is received, with the remaining balance
                    due upon final launch.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#111110]/15 text-xs text-[#4a4843] space-y-1.5">
                  <p>
                    <span className="font-bold text-[#111110]">Email:</span>{' '}
                    <a
                      href="mailto:singhmanmeet7471@gmail.com?subject=Free%20Booking%20Website%20Inquiry"
                      className="underline underline-offset-4 hover:text-[#c8120a]"
                    >
                      singhmanmeet7471@gmail.com
                    </a>
                  </p>
                  <p>
                    <span className="font-bold text-[#111110]">Turnaround:</span>{' '}
                    Preview after 50% deposit · 7-day full launch
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submittedRequest ? (
                  <div
                    role="status"
                    className="rounded-lg border border-[#111110]/15 bg-[#f7f3ee] p-7 space-y-4"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#c8120a]">
                      <Check className="w-4 h-4" />
                      <span>Email Draft Ready</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#111110]">
                      Thanks, {submittedRequest.ownerName}. Opening your email
                      app.
                    </h3>
                    <p className="text-sm text-[#4a4843]">
                      Prepared your free booking details for{' '}
                      <span className="font-semibold text-[#111110]">
                        {submittedRequest.businessName}
                      </span>{' '}
                      ({submittedRequest.industry}). Just send the draft in your
                      email app, or tap below if it did not open automatically.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildBookingMailtoUrl(submittedRequest)}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#f7f3ee] bg-[#c8120a] rounded-md hover:bg-[#a80f08] transition-colors"
                      >
                        <span>Open Email App</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRequest(null);
                          setFormErrors({});
                        }}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#111110] bg-white border border-[#111110]/25 rounded-md hover:bg-[#ede7df] transition-colors"
                      >
                        Submit Another Business
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    autoComplete="off"
                    className="rounded-lg border border-[#111110]/15 bg-[#f7f3ee] p-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="owner-name"
                          className="block text-xs font-bold uppercase tracking-wide text-[#111110] mb-1"
                        >
                          Your Name
                        </label>
                        <input
                          id="owner-name"
                          type="text"
                          value={formState.ownerName}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              ownerName: e.target.value,
                            }))
                          }
                          placeholder="Jordan Rivera"
                          className="w-full rounded-md border border-[#111110]/20 bg-white px-3.5 py-2 text-sm text-[#111110] placeholder:text-[#88827a] focus:border-[#c8120a] focus:outline-none focus:ring-2 focus:ring-[#c8120a]/20"
                        />
                        {formErrors.ownerName && (
                          <p className="mt-1 text-xs font-semibold text-[#c8120a]">
                            Error: {formErrors.ownerName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="business-name"
                          className="block text-xs font-bold uppercase tracking-wide text-[#111110] mb-1"
                        >
                          Business Name
                        </label>
                        <input
                          ref={businessInputRef}
                          id="business-name"
                          type="text"
                          value={formState.businessName}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              businessName: e.target.value,
                            }))
                          }
                          placeholder="Rivera Heating & Cooling"
                          className="w-full rounded-md border border-[#111110]/20 bg-white px-3.5 py-2 text-sm text-[#111110] placeholder:text-[#88827a] focus:border-[#c8120a] focus:outline-none focus:ring-2 focus:ring-[#c8120a]/20"
                        />
                        {formErrors.businessName && (
                          <p className="mt-1 text-xs font-semibold text-[#c8120a]">
                            Error: {formErrors.businessName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-info"
                          className="block text-xs font-bold uppercase tracking-wide text-[#111110] mb-1"
                        >
                          Email or Phone
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          value={formState.contactInfo}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              contactInfo: e.target.value,
                            }))
                          }
                          placeholder="(555) 234-5678"
                          className="w-full rounded-md border border-[#111110]/20 bg-white px-3.5 py-2 text-sm text-[#111110] placeholder:text-[#88827a] focus:border-[#c8120a] focus:outline-none focus:ring-2 focus:ring-[#c8120a]/20"
                        />
                        {formErrors.contactInfo && (
                          <p className="mt-1 text-xs font-semibold text-[#c8120a]">
                            Error: {formErrors.contactInfo}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="business-industry"
                          className="block text-xs font-bold uppercase tracking-wide text-[#111110] mb-1"
                        >
                          Industry
                        </label>
                        <select
                          id="business-industry"
                          value={formState.industry}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              industry: e.target.value,
                            }))
                          }
                          className="w-full rounded-md border border-[#111110]/20 bg-white px-3.5 py-2 text-sm text-[#111110] focus:border-[#c8120a] focus:outline-none focus:ring-2 focus:ring-[#c8120a]/20"
                        >
                          <option value="Home & Auto">Home & Auto</option>
                          <option value="Food & Retail">Food & Retail</option>
                          <option value="Health & Wellness">
                            Health & Wellness
                          </option>
                          <option value="Other Local Business">
                            Other Local Business
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-notes"
                        className="block text-xs font-bold uppercase tracking-wide text-[#111110] mb-1"
                      >
                        City & Services (Optional)
                      </label>
                      <input
                        id="project-notes"
                        type="text"
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            notes: e.target.value,
                          }))
                        }
                        placeholder="Serving Greater Tacoma · Repair, tune-ups, and installations"
                        className="w-full rounded-md border border-[#111110]/20 bg-white px-3.5 py-2 text-sm text-[#111110] placeholder:text-[#88827a] focus:border-[#c8120a] focus:outline-none focus:ring-2 focus:ring-[#c8120a]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#c8120a] text-[#f7f3ee] text-xs font-bold uppercase tracking-wide hover:bg-[#a80f08] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8120a] focus-visible:ring-offset-2"
                    >
                      <span>Send Free Booking</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Compact Footer */}
      <footer className="border-t border-[#111110]/15 bg-[#f7f3ee] py-8">
        <div className="max-w-6xl mx-auto px-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#59554e]">
            <p>
              <span className="font-bold uppercase tracking-[0.04em] text-[#111110]">
                Mainstreet
              </span>{' '}
              · Fast, mobile-friendly websites for local businesses · ©{' '}
              {new Date().getFullYear()}
            </p>
            <div className="flex flex-wrap items-center gap-5 font-semibold uppercase tracking-wide text-[#4a4843]">
              <a href="#services" className="hover:text-[#111110]">
                Services
              </a>
              <a href="#contact" className="hover:text-[#111110]">
                Free Booking
              </a>
              <a
                href="mailto:singhmanmeet7471@gmail.com?subject=Free%20Booking%20Website%20Inquiry"
                className="hover:text-[#111110]"
              >
                singhmanmeet7471@gmail.com
              </a>
            </div>
          </div>
          <p className="pt-3 border-t border-[#111110]/10 text-xs text-[#59554e]">
            <span className="font-bold uppercase tracking-wide text-[#111110]">
              Privacy Note
            </span>{' '}
            · This website does not store your personal data or use cookies.
            Clicking send opens your own email app.
          </p>
        </div>
      </footer>
    </div>
  );
}
