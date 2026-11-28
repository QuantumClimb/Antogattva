import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { NGO_CONFIG } from '../data/ngoData';
import { AppRoute, BrandLogo } from './Navbar';
import { InfoModal } from './InfoModal';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

interface PolicyDoc {
  title: string;
  subtitle: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
}

const LEGAL_POLICIES: Record<string, PolicyDoc> = {
  '80g': {
    title: '80G & 12A Tax Exemption Policy',
    subtitle: 'Income Tax Act, 1961 Compliance',
    paragraphs: [
      `All voluntary contributions made to ${NGO_CONFIG.name} by Indian residents are eligible for a 50% income tax deduction under Section 80G of the Income Tax Act, 1961.`,
      'Upon completion of a donation, an official digital receipt quoting our 80G Unique Registration Number and your PAN (where provided) is issued for filing Form 10BE tax claims.',
    ],
    facts: [
      { label: '80G URN', value: NGO_CONFIG.reg80G },
      { label: '12A URN', value: NGO_CONFIG.reg12A },
      { label: 'MCA CSR-1', value: NGO_CONFIG.csrReg },
    ],
  },
  privacy: {
    title: 'Donor & Supporter Privacy Policy',
    subtitle: 'Data Stewardship & Confidentiality',
    paragraphs: [
      `${NGO_CONFIG.name} collects donor and artisan-shop customer information solely to issue statutory 80G receipts, fulfil artisan deliveries, and share requested impact updates.`,
      'We never sell, rent, or trade donor contact records or PAN details with third-party marketers. All records are stored strictly for statutory audit compliance.',
    ],
    facts: [
      { label: 'Grievance Officer', value: 'trust@antogattvafoundation.org' },
      { label: 'Data Retention', value: 'Statutory 7-Year Audit Window' },
    ],
  },
  refund: {
    title: 'Donation Refund & Cancellation Policy',
    subtitle: 'Transparent Financial Governance',
    paragraphs: [
      'Contributions to grassroots programmes are committed rapidly to field partners; however, if an erroneous or duplicate transaction occurs, donors may write to us within 7 working days of the transaction date.',
      'Verified duplicate or erroneous donations are refunded within 10 business days to the original payment method upon review by our audit trustee.',
    ],
    facts: [
      { label: 'Support Desk', value: NGO_CONFIG.email },
      { label: 'Response Window', value: 'Within 48 Business Hours' },
    ],
  },
};

export function Footer({ onNavigate }: FooterProps) {
  const [activePolicy, setActivePolicy] = useState<PolicyDoc | null>(null);

  return (
    <footer className="bg-[#262626] text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: NGO Brand & Social */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block [&_span]:text-white"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="text-sm leading-relaxed text-neutral-400">
              A registered Indian grassroots non-profit dedicated to holistic rural
              development, artisan livelihoods, veteran welfare, and ecological balance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Facebook', icon: Facebook, href: '#contact' },
                { label: 'Instagram', icon: Instagram, href: '#contact' },
                { label: 'LinkedIn', icon: Linkedin, href: '#contact' },
                { label: 'YouTube', icon: Youtube, href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/', 'contact');
                    }}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-300 hover:border-[#EA6A54] hover:bg-[#EA6A54] hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', route: '/' as AppRoute, section: 'about' },
                { label: 'Our 11 Objectives', route: '/' as AppRoute, section: 'objectives' },
                { label: 'Our Story', route: '/' as AppRoute, section: 'story' },
                { label: 'Leadership', route: '/' as AppRoute, section: 'leadership' },
                { label: 'Artisan Shop', route: '/shop' as AppRoute },
                { label: 'Donate Now', route: '/donate' as AppRoute },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.section ? `/#${link.section}` : link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route, link.section);
                    }}
                    className="text-neutral-300 hover:text-[#EA6A54] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 80G & Legal Policies */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Governance &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy(LEGAL_POLICIES['80g'])}
                  className="text-neutral-300 hover:text-[#49B675] transition-colors cursor-pointer text-left"
                >
                  80G &amp; 12A Tax Exemption
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy(LEGAL_POLICIES.privacy)}
                  className="text-neutral-300 hover:text-[#49B675] transition-colors cursor-pointer text-left"
                >
                  Privacy &amp; Data Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy(LEGAL_POLICIES.refund)}
                  className="text-neutral-300 hover:text-[#49B675] transition-colors cursor-pointer text-left"
                >
                  Refund &amp; Cancellation Policy
                </button>
              </li>
              <li className="pt-2 text-xs text-neutral-400 space-y-1">
                <p>80G Reg: {NGO_CONFIG.reg80G}</p>
                <p>CSR-1 ID: {NGO_CONFIG.csrReg}</p>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EA6A54] shrink-0 mt-1" aria-hidden="true" />
                <span>{NGO_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#49B675] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${NGO_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {NGO_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EA6A54] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${NGO_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {NGO_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © {new Date().getFullYear()} {NGO_CONFIG.name}. All rights reserved. Registered Public Charitable Trust, India.
          </p>
          <p className="text-neutral-400">
            Donations eligible for 80G tax exemption · Transparent grassroots impact
          </p>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <InfoModal
          title={activePolicy.title}
          subtitle={activePolicy.subtitle}
          paragraphs={activePolicy.paragraphs}
          keyFacts={activePolicy.facts}
          onClose={() => setActivePolicy(null)}
        />
      )}
    </footer>
  );
}
