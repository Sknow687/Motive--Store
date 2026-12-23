import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onSelectCategory?: (category: any) => void;
  onSelectQuickFilter?: (filter: 'Top Jackets' | 'Go-to Fleece' | 'Winter Boots') => void;
  onOpenPass?: () => void;
  onScrollToCatalog?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectQuickFilter,
  onOpenPass,
  onScrollToCatalog,
}) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCategoryClick = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    if (cat !== 'About' && onScrollToCatalog) {
      onScrollToCatalog();
    }
  };

  const handleDiscoverClick = (action: () => void) => {
    action();
    if (onScrollToCatalog) {
      onScrollToCatalog();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please acknowledge the Privacy Policy to subscribe.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setConsent(false);
  };

  const columns = [
    {
      heading: 'Shop',
      links: [
        { label: "Women's", action: () => handleCategoryClick("Women's") },
        { label: "Men's", action: () => handleCategoryClick("Men's") },
        { label: "Kids'", action: () => handleCategoryClick('Kids') },
        { label: 'Footwear', action: () => handleCategoryClick('Footwear') },
        { label: 'Equipment', action: () => handleCategoryClick('Bags & Gear') },
        { label: 'By Activity', action: () => handleCategoryClick('Shop the Season') },
        { label: 'Gift Guides', action: () => handleCategoryClick('Sale') },
        { label: 'Seasonal Drops', action: () => handleCategoryClick('Shop the Season') },
      ],
    },
    {
      heading: 'Help',
      links: [
        { label: 'Help Center', action: () => handleCategoryClick('About') },
        { label: 'Size Chart', action: () => handleCategoryClick('About') },
        { label: 'Shipping & Returns', action: () => handleCategoryClick('About') },
        { label: 'Partner Info', action: () => handleCategoryClick('About') },
        { label: 'Contact Us', action: () => handleCategoryClick('About') },
        { label: 'FAQ', action: () => handleCategoryClick('About') },
      ],
    },
    {
      heading: 'About Us',
      links: [
        { label: 'Who We Are', action: () => handleCategoryClick('About') },
        { label: 'Our Vision', action: () => handleCategoryClick('About') },
        { label: 'Sustainability', action: () => handleCategoryClick('About') },
        { label: 'Editorial Stories', action: () => handleCategoryClick('About') },
        { label: 'Brand Partners', action: () => handleCategoryClick('About') },
        { label: 'Careers', action: () => handleCategoryClick('About') },
      ],
    },
    {
      heading: 'Discover',
      links: [
        {
          label: "Men's Fall Jackets",
          action: () =>
            handleDiscoverClick(() =>
              onSelectQuickFilter ? onSelectQuickFilter('Top Jackets') : handleCategoryClick("Men's")
            ),
        },
        {
          label: 'Gear For Rainy Hikes',
          action: () =>
            handleDiscoverClick(() =>
              onSelectQuickFilter ? onSelectQuickFilter('Top Jackets') : handleCategoryClick('Bags & Gear')
            ),
        },
        {
          label: 'Cold Weather Gear',
          action: () =>
            handleDiscoverClick(() =>
              onSelectQuickFilter ? onSelectQuickFilter('Winter Boots') : handleCategoryClick('Shop the Season')
            ),
        },
        {
          label: 'Everyday Sneakers',
          action: () => handleCategoryClick('Footwear'),
        },
        {
          label: 'Technical Fleece',
          action: () =>
            handleDiscoverClick(() =>
              onSelectQuickFilter ? onSelectQuickFilter('Go-to Fleece') : handleCategoryClick('Shop the Season')
            ),
        },
        {
          label: 'Large Duffel Bags',
          action: () => handleCategoryClick('Bags & Gear'),
        },
      ],
    },
    {
      heading: 'Explore',
      links: [
        { label: 'MOTIVE Pass', action: () => onOpenPass && onOpenPass() },
        { label: 'The MOTIVE App', action: () => onOpenPass && onOpenPass() },
        { label: 'Upcoming Drops', action: () => handleCategoryClick('Shop the Season') },
        { label: 'Student Perks', action: () => onOpenPass && onOpenPass() },
        { label: 'Member Access', action: () => onOpenPass && onOpenPass() },
      ],
    },
  ];

  return (
    <footer className="bg-white text-neutral-900 font-sans border-t border-neutral-200">
      {/* Top Section — 5-Column Link Directory */}
      <div className="max-w-7xl mx-auto px-8 pt-14 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-[12px]">
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[13px] font-semibold text-neutral-900 mb-3.5">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="text-left text-neutral-500 hover:text-black transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section — 2-Column Split */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="border-t border-neutral-200 pt-10 pb-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0">
          {/* Left Column — Join Our Email List + Explore the Archive */}
          <div className="md:pr-12 md:border-r md:border-neutral-200 flex flex-col justify-between">
            {/* Join Our Email List */}
            <div className="max-w-md">
              <h3 className="text-[18px] font-semibold text-neutral-900 tracking-tight">
                Join Our Email List
              </h3>
              <p className="text-[13px] text-neutral-500 mt-1 mb-4">
                Movement is everywhere. Even in your inbox.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2.5 h-11 px-3.5 border border-neutral-300 bg-neutral-50 text-[12px] text-neutral-800">
                  <Check className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>You’re on the list. Watch your inbox for upcoming drops.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex items-stretch">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Email Address *"
                      aria-label="Email Address"
                      className="flex-1 min-w-0 border border-neutral-400 border-r-0 rounded-none h-11 px-3.5 text-[13px] text-neutral-900 placeholder:text-neutral-500 bg-white outline-none focus:border-black transition-colors"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to email list"
                      className="w-12 h-11 bg-neutral-900 hover:bg-black text-white rounded-none flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <label className="mt-3.5 flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (error) setError('');
                      }}
                      className="mt-0.5 w-4 h-4 rounded-none border border-neutral-400 accent-neutral-900 shrink-0 cursor-pointer"
                    />
                    <span className="text-[11px] leading-relaxed text-neutral-500">
                      I acknowledge that I have read and understood the{' '}
                      <button
                        type="button"
                        onClick={() => handleCategoryClick('About')}
                        className="underline text-neutral-700 hover:text-black cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and consent to receive drop updates.
                    </span>
                  </label>

                  {error && (
                    <p className="mt-2 text-[11px] text-red-600">{error}</p>
                  )}
                </form>
              )}
            </div>

            {/* Explore the Archive */}
            <div className="max-w-md border-t border-neutral-200 mt-8 pt-8">
              <h3 className="text-[18px] font-semibold text-neutral-900 tracking-tight">
                Explore the Archive
              </h3>
              <p className="text-[13px] text-neutral-500 mt-1 mb-4">
                Browse handpicked technical gear and everyday rotation essentials.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryClick('Shop the Season')}
                className="bg-neutral-900 hover:bg-black text-white text-[12px] font-semibold px-5 py-2.5 rounded-none transition-colors cursor-pointer"
              >
                Browse Catalog
              </button>
            </div>
          </div>

          {/* Right Column — Follow MOTIVE + Download the App + Affiliate Disclosure */}
          <div className="md:pl-12 flex flex-col justify-between">
            <div>
              {/* Follow MOTIVE */}
              <div className="md:pt-12">
                <h3 className="text-[18px] font-semibold text-neutral-900 tracking-tight">
                  Follow MOTIVE
                </h3>
                <div className="mt-4 flex items-center gap-5 text-neutral-900">
                  {/* YouTube */}
                  <a
                    href="#youtube"
                    onClick={(e) => e.preventDefault()}
                    aria-label="MOTIVE on YouTube"
                    className="hover:opacity-65 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="#instagram"
                    onClick={(e) => e.preventDefault()}
                    aria-label="MOTIVE on Instagram"
                    className="hover:opacity-65 transition-opacity"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  {/* TikTok */}
                  <a
                    href="#tiktok"
                    onClick={(e) => e.preventDefault()}
                    aria-label="MOTIVE on TikTok"
                    className="hover:opacity-65 transition-opacity"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>

                  {/* Pinterest */}
                  <a
                    href="#pinterest"
                    onClick={(e) => e.preventDefault()}
                    aria-label="MOTIVE on Pinterest"
                    className="hover:opacity-65 transition-opacity"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Download the App */}
              <div className="max-w-xs border-t border-neutral-200 mt-8 pt-8">
                <h3 className="text-[18px] font-semibold text-neutral-900 tracking-tight mb-4">
                  Download the App
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenPass && onOpenPass()}
                  className="inline-flex items-center gap-2.5 bg-neutral-900 hover:bg-black text-white px-4 py-2 rounded-none transition-colors cursor-pointer"
                >
                  <svg width="18" height="20" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[9px] font-normal tracking-wide text-neutral-300">
                      Download on the
                    </span>
                    <span className="block text-[14px] font-semibold tracking-tight -mt-0.5">
                      App Store
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Required Amazon Associates Disclosure */}
            <p className="mt-10 text-[11px] leading-relaxed text-neutral-400 max-w-md">
              As an Amazon Associate, MOTIVE earns from qualifying purchases. All trademarks and brand names are property of their respective holders.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
