import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  FileCheck2,
  HeartHandshake,
  CheckCircle2,
  X,
  Printer,
  ArrowLeft,
} from 'lucide-react';
import { CORE_OBJECTIVES, NGO_CONFIG, formatINR } from '../data/ngoData';
import { AppRoute } from '../components/Navbar';

interface DonatePageProps {
  initialCause?: string;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

const CAUSE_OPTIONS = [
  'Where Needed Most',
  ...CORE_OBJECTIVES.map((obj) => obj.title),
];

function getImpactEquivalence(amount: number, frequency: 'one-time' | 'monthly'): string {
  const suffix = frequency === 'monthly' ? ' every month' : '';
  if (amount >= 10000) {
    return `Supports a village learning circle or equips a rural women’s livelihood cooperative with raw materials${suffix}.`;
  }
  if (amount >= 5000) {
    return `Funds a semester of inclusive schooling and nutrition for 3 rural children or supports a Veer Nari family grant${suffix}.`;
  }
  if (amount >= 2500) {
    return `Provides preventive health check-ups and Ayurveda wellness kits for 15 rural households${suffix}.`;
  }
  if (amount >= 1000) {
    return `Delivers nutritious midday meals for 25 children or plants 20 native agroforestry saplings${suffix}.`;
  }
  return `Contributes directly toward school books, nutrition kits, and primary rural healthcare outreach${suffix}.`;
}

interface DonorForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  pan: string;
}

interface DonorErrors {
  amount?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  pan?: string;
}

export function DonatePage({ initialCause, onNavigate }: DonatePageProps) {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(2500);
  const [customAmount, setCustomAmount] = useState('');
  const [cause, setCause] = useState<string>(
    initialCause && CAUSE_OPTIONS.includes(initialCause)
      ? initialCause
      : 'Where Needed Most'
  );
  const [donor, setDonor] = useState<DonorForm>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    pan: '',
  });
  const [errors, setErrors] = useState<DonorErrors>({});
  const [receiptModal, setReceiptModal] = useState<{
    referenceId: string;
    amount: number;
    frequency: 'one-time' | 'monthly';
    cause: string;
    donor: DonorForm;
    timestamp: string;
  } | null>(null);

  useEffect(() => {
    if (initialCause && CAUSE_OPTIONS.includes(initialCause)) {
      setCause(initialCause);
    }
  }, [initialCause]);

  const activeAmount =
    selectedPreset === 'custom' ? Number(customAmount) || 0 : selectedPreset;

  const validate = (): boolean => {
    const next: DonorErrors = {};
    if (!activeAmount || activeAmount < 100) {
      next.amount = 'Please choose or enter a contribution of at least ₹100.';
    }
    if (!donor.fullName.trim() || donor.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name as it should appear on the receipt.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donor.email.trim())) {
      next.email = 'Please enter a valid email address for your 80G receipt.';
    }
    const cleanPhone = donor.phone.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || !/^\d{10,13}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!donor.address.trim() || donor.address.trim().length < 8) {
      next.address = 'Please enter your city and postal address.';
    }
    if (donor.pan.trim()) {
      const panUpper = donor.pan.trim().toUpperCase();
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panUpper)) {
        next.pan = 'PAN format should be 10 characters (e.g. ABCDE1234F).';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setReceiptModal({
      referenceId: `AGF-${new Date().getFullYear()}-${randomCode}`,
      amount: activeAmount,
      frequency,
      cause,
      donor: {
        ...donor,
        pan: donor.pan.trim().toUpperCase(),
      },
      timestamp: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#EA6A54] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-xs font-bold tracking-[0.2em] uppercase text-white/90">
              DIRECT GRASSROOTS GIVING · 80G TAX EXEMPT
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Every Contribution Fuels Our 11 Grassroots Objectives
            </h1>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-white/95">
              88.4% of every rupee donated goes directly into rural healthcare, inclusive education, women’s livelihoods, ecological conservation, and veteran family welfare across India.
            </p>
          </div>
        </div>
      </section>

      {/* Main Donation Workspace */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left / Primary Interactive Donation Card */}
            <div className="lg:col-span-8 bg-white rounded-lg border border-neutral-200 p-6 sm:p-8 lg:p-10 shadow-xs">
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Step 1: Giving Frequency Toggle */}
                <div>
                  <h2 className="font-display text-lg font-bold text-[#333333] mb-3">
                    1. Choose Giving Frequency
                  </h2>
                  <div
                    role="group"
                    aria-label="Donation frequency"
                    className="grid grid-cols-2 p-1 rounded-md bg-[#F7F7F7] border border-neutral-200 max-w-md"
                  >
                    <button
                      type="button"
                      onClick={() => setFrequency('one-time')}
                      className={`py-2.5 px-4 rounded-sm font-display text-sm font-bold transition-colors cursor-pointer ${
                        frequency === 'one-time'
                          ? 'bg-[#EA6A54] text-white shadow-xs'
                          : 'text-[#555555] hover:text-[#333333]'
                      }`}
                    >
                      One-Time
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`py-2.5 px-4 rounded-sm font-display text-sm font-bold transition-colors cursor-pointer ${
                        frequency === 'monthly'
                          ? 'bg-[#49B675] text-white shadow-xs'
                          : 'text-[#555555] hover:text-[#333333]'
                      }`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                {/* Step 2: Preset INR Amount Buttons + Custom Input */}
                <div>
                  <h2 className="font-display text-lg font-bold text-[#333333] mb-3">
                    2. Select Donation Amount (INR)
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {PRESET_AMOUNTS.map((amt) => {
                      const isActive = selectedPreset === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedPreset(amt);
                            if (errors.amount) setErrors({ ...errors, amount: undefined });
                          }}
                          className={`py-3.5 px-4 rounded-md border font-display text-base font-bold tabular-nums transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#EA6A54] bg-[#EA6A54]/10 text-[#D55540]'
                              : 'border-neutral-200 bg-white text-[#333333] hover:border-neutral-400'
                          }`}
                        >
                          {formatINR(amt)}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setSelectedPreset('custom')}
                      className={`py-3.5 px-4 rounded-md border font-display text-sm font-bold transition-colors cursor-pointer ${
                        selectedPreset === 'custom'
                          ? 'border-[#EA6A54] bg-[#EA6A54]/10 text-[#D55540]'
                          : 'border-neutral-200 bg-white text-[#555555] hover:border-neutral-400'
                      }`}
                    >
                      Custom Amount
                    </button>
                  </div>

                  {selectedPreset === 'custom' && (
                    <div className="mt-4 max-w-sm">
                      <label
                        htmlFor="custom-donation-amount"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        Enter Custom Amount (₹)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-display font-bold text-neutral-500">
                          ₹
                        </span>
                        <input
                          id="custom-donation-amount"
                          type="number"
                          min={100}
                          step={50}
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            if (errors.amount) setErrors({ ...errors, amount: undefined });
                          }}
                          placeholder="e.g. 3500"
                          className="w-full pl-8 pr-4 py-3 rounded-md border border-neutral-300 text-base font-semibold text-[#333333] tabular-nums focus:border-[#EA6A54]"
                        />
                      </div>
                    </div>
                  )}

                  {errors.amount && (
                    <p className="mt-2 text-xs font-medium text-[#D55540]">
                      {errors.amount}
                    </p>
                  )}

                  {/* Dynamic Impact Note */}
                  {activeAmount >= 100 && (
                    <p className="mt-4 px-4 py-3 rounded-md bg-[#F7F7F7] text-sm text-[#4A4A4A] leading-relaxed">
                      <span className="font-semibold text-[#49B675]">Your Impact: </span>
                      {getImpactEquivalence(activeAmount, frequency)}
                    </p>
                  )}
                </div>

                {/* Step 3: Select a Cause Dropdown */}
                <div>
                  <label
                    htmlFor="donation-cause"
                    className="block font-display text-lg font-bold text-[#333333] mb-3"
                  >
                    3. Select a Cause
                  </label>
                  <select
                    id="donation-cause"
                    value={cause}
                    onChange={(e) => setCause(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-neutral-300 bg-white text-sm font-medium text-[#333333] focus:border-[#EA6A54]"
                  >
                    {CAUSE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 4: Donor Details Form */}
                <div className="pt-2 border-t border-neutral-200">
                  <h2 className="font-display text-lg font-bold text-[#333333] mb-1">
                    4. Donor Details
                  </h2>
                  <p className="text-xs text-neutral-500 mb-5">
                    Required to issue your official digital 80G tax exemption receipt.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="donor-name"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        Full Name <span className="text-[#EA6A54]">*</span>
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        required
                        value={donor.fullName}
                        onChange={(e) => {
                          setDonor({ ...donor, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g. Rajeshwar Kulkarni"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] ${
                          errors.fullName ? 'border-[#EA6A54]' : 'border-neutral-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#D55540]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="donor-email"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        Email Address <span className="text-[#EA6A54]">*</span>
                      </label>
                      <input
                        id="donor-email"
                        type="email"
                        required
                        value={donor.email}
                        onChange={(e) => {
                          setDonor({ ...donor, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="name@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] ${
                          errors.email ? 'border-[#EA6A54]' : 'border-neutral-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#D55540]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="donor-phone"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        Phone Number <span className="text-[#EA6A54]">*</span>
                      </label>
                      <input
                        id="donor-phone"
                        type="tel"
                        required
                        value={donor.phone}
                        onChange={(e) => {
                          setDonor({ ...donor, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98765 43210"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] tabular-nums ${
                          errors.phone ? 'border-[#EA6A54]' : 'border-neutral-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#D55540]">{errors.phone}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="donor-address"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        Address <span className="text-[#EA6A54]">*</span>
                      </label>
                      <input
                        id="donor-address"
                        type="text"
                        required
                        value={donor.address}
                        onChange={(e) => {
                          setDonor({ ...donor, address: e.target.value });
                          if (errors.address) setErrors({ ...errors, address: undefined });
                        }}
                        placeholder="Street Address, City, State, PIN Code"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] ${
                          errors.address ? 'border-[#EA6A54]' : 'border-neutral-300'
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-[#D55540]">{errors.address}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="donor-pan"
                        className="block text-xs font-semibold text-[#333333] mb-1.5"
                      >
                        PAN Number{' '}
                        <span className="font-normal text-neutral-500">
                          (Optional — Required for 80G Tax Exemption Certificate)
                        </span>
                      </label>
                      <input
                        id="donor-pan"
                        type="text"
                        maxLength={10}
                        value={donor.pan}
                        onChange={(e) => {
                          setDonor({ ...donor, pan: e.target.value.toUpperCase() });
                          if (errors.pan) setErrors({ ...errors, pan: undefined });
                        }}
                        placeholder="e.g. ABCDE1234F"
                        className={`w-full sm:max-w-xs px-3.5 py-2.5 text-sm uppercase tracking-wider rounded-md border bg-white text-[#333333] tabular-nums ${
                          errors.pan ? 'border-[#EA6A54]' : 'border-neutral-300'
                        }`}
                      />
                      {errors.pan && (
                        <p className="mt-1 text-xs text-[#D55540]">{errors.pan}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Trust Assurances + Primary Submit CTA */}
                <div className="pt-4 border-t border-neutral-200 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#4A4A4A]">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#49B675]" aria-hidden="true" />
                      100% Secure
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-[#49B675]" aria-hidden="true" />
                      80G Tax Exempt
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-[#EA6A54]" aria-hidden="true" />
                      Direct Grassroots Impact
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white font-display text-sm sm:text-base font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    PROCEED TO DONATE{' '}
                    {activeAmount >= 100
                      ? `· ${formatINR(activeAmount)}${frequency === 'monthly' ? ' / mo' : ''}`
                      : ''}
                  </button>
                </div>
              </form>
            </div>

            {/* Right Sidebar: Transparency & Direct Allocation Summary */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-lg border border-neutral-200 p-6 space-y-5">
                <h3 className="font-display text-base font-bold text-[#333333]">
                  Where Your Contribution Goes
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      label: 'Direct Field Programmes & Materials',
                      pct: '88.4%',
                      barWidth: 'w-[88.4%]',
                      color: 'bg-[#49B675]',
                    },
                    {
                      label: 'Monitoring, Audits & Community Training',
                      pct: '7.2%',
                      barWidth: 'w-[7.2%]',
                      color: 'bg-[#EA6A54]',
                    },
                    {
                      label: 'Core Trust Administration',
                      pct: '4.4%',
                      barWidth: 'w-[4.4%]',
                      color: 'bg-neutral-400',
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#333333]">
                        <span>{row.label}</span>
                        <span className="tabular-nums">{row.pct}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F7F7F7] overflow-hidden">
                        <div className={`h-full rounded-full ${row.color} ${row.barWidth}`} />
                      </div>
                    </div>
                  ))}
                </div>

                <dl className="pt-4 border-t border-neutral-200 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-neutral-500">80G Certificate No.</dt>
                    <dd className="font-semibold text-[#333333] tabular-nums">
                      {NGO_CONFIG.reg80G}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-neutral-500">12A Registration</dt>
                    <dd className="font-semibold text-[#333333] tabular-nums">
                      {NGO_CONFIG.reg12A}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-neutral-500">CSR-1 Registration</dt>
                    <dd className="font-semibold text-[#333333] tabular-nums">
                      {NGO_CONFIG.csrReg}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white rounded-lg border border-neutral-200 p-6 space-y-3">
                <h3 className="font-display text-base font-bold text-[#333333]">
                  Prefer Supporting Artisans Directly?
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Explore handwoven khadi, pure wild forest honey, terracotta lamps, and heirloom millets crafted by our community collectives.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#49B675] hover:text-[#3A9C61] transition-colors cursor-pointer"
                >
                  Visit the Artisan Shop →
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Confirmation & Payment Summary Modal */}
      {receiptModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donation-summary-title"
          onClick={() => setReceiptModal(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-lg shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#49B675] px-6 py-5 text-white flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3
                    id="donation-summary-title"
                    className="font-display text-lg font-bold"
                  >
                    Donation Pledge &amp; Payment Summary
                  </h3>
                  <p className="text-xs text-white/90 mt-0.5 tabular-nums">
                    Reference: {receiptModal.referenceId} · {receiptModal.timestamp}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReceiptModal(null)}
                aria-label="Close summary modal"
                className="w-8 h-8 rounded-md flex items-center justify-center text-white/90 hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-6 overflow-y-auto space-y-5">
              <div className="text-center py-4 bg-[#F7F7F7] rounded-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {receiptModal.frequency === 'monthly'
                    ? 'Monthly Contribution'
                    : 'One-Time Contribution'}
                </p>
                <p className="font-display text-3xl font-extrabold text-[#EA6A54] mt-1 tabular-nums">
                  {formatINR(receiptModal.amount)}
                </p>
                <p className="text-xs font-medium text-[#333333] mt-1">
                  Designated Cause: {receiptModal.cause}
                </p>
              </div>

              <dl className="divide-y divide-neutral-200 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">Donor Name</dt>
                  <dd className="font-semibold text-[#333333] text-right">
                    {receiptModal.donor.fullName}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">Email</dt>
                  <dd className="font-medium text-[#333333] text-right break-all">
                    {receiptModal.donor.email}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">Phone</dt>
                  <dd className="font-medium text-[#333333] text-right tabular-nums">
                    {receiptModal.donor.phone}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">Address</dt>
                  <dd className="font-medium text-[#333333] text-right max-w-[240px]">
                    {receiptModal.donor.address}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-neutral-500">80G PAN</dt>
                  <dd className="font-semibold text-[#333333] text-right tabular-nums">
                    {receiptModal.donor.pan || 'Not provided'}
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-neutral-500 bg-[#F7F7F7] p-3.5 rounded-md">
                Thank you for standing with {NGO_CONFIG.name}. A confirmation email with UPI / bank transfer details and your official 80G tax receipt ({NGO_CONFIG.reg80G}) will be sent to{' '}
                <span className="font-semibold text-[#333333]">{receiptModal.donor.email}</span>.
              </p>
            </div>

            <div className="px-6 py-4 bg-[#F7F7F7] border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-semibold text-[#333333] transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Print Summary
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setReceiptModal(null);
                    onNavigate('/');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#555555] hover:text-[#333333] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptModal(null)}
                  className="px-5 py-2 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
