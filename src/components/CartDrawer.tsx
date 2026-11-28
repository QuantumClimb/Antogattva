import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { NGO_CONFIG, formatINR } from '../data/ngoData';
import { SmartImage } from './SmartImage';

interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export function CartDrawer() {
  const {
    items,
    totalItems,
    grandTotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<{
    whatsappUrl: string;
    messageText: string;
    orderTotal: number;
    customerName: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || cleanPhone.length < 10 || !/^\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.address.trim() || form.address.trim().length < 10) {
      nextErrors.address = 'Please enter your complete delivery address and PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} x ${item.quantity} = ${formatINR(
          item.product.price * item.quantity
        )}`
    );

    const lines = [
      `Namaste ${NGO_CONFIG.name} Team!`,
      `I would like to place an artisan shop order:`,
      '',
      `*Order Items:*`,
      ...itemLines,
      '',
      `*Grand Total:* ${formatINR(grandTotal)}`,
      '',
      `*Customer Details:*`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Delivery Address: ${form.address.trim()}`,
    ];

    if (form.notes.trim()) {
      lines.push(`Order Notes: ${form.notes.trim()}`);
    }

    const messageText = lines.join('\n');
    const whatsappUrl = `https://wa.me/${NGO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      messageText
    )}`;

    // Open in a new tab using a programmatic anchor element (avoids window.open popup blocks)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setConfirmation({
      whatsappUrl,
      messageText,
      orderTotal: grandTotal,
      customerName: form.name.trim(),
    });
  };

  const handleCopyOrder = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  const handleStartNewOrder = () => {
    clearCart();
    setConfirmation(null);
    setForm({ name: '', phone: '', address: '', notes: '' });
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart and WhatsApp Checkout"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#EA6A54]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#333333]">
              Your Artisan Cart
            </h2>
            <span className="text-xs font-semibold text-neutral-500 tabular-nums">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-md flex items-center justify-center text-neutral-500 hover:bg-[#F7F7F7] hover:text-[#333333] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Confirmation Banner */}
          {confirmation && (
            <div
              className="rounded-lg border border-[#49B675]/40 bg-[#49B675]/10 p-4 space-y-3"
              role="status"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-[#3A9C61] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-[#264D34]">
                  <p className="font-bold">WhatsApp Order Ready, {confirmation.customerName}!</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#2F5E40]">
                    Your order summary for{' '}
                    <span className="font-semibold tabular-nums">
                      {formatINR(confirmation.orderTotal)}
                    </span>{' '}
                    has been prepared for WhatsApp. Send the pre-filled message to confirm delivery with our artisan collective coordinator.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#49B675] hover:bg-[#3A9C61] text-white text-xs font-semibold transition-colors"
                >
                  Open WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-neutral-300 bg-white hover:bg-neutral-50 text-[#333333] text-xs font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#49B675]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Order Text
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="text-xs font-medium text-neutral-600 hover:text-[#EA6A54] underline ml-auto cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F7F7] flex items-center justify-center text-neutral-400">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="font-display text-base font-semibold text-[#333333]">
                Your cart is currently empty
              </p>
              <p className="text-sm text-neutral-500 max-w-xs mx-auto">
                Explore handcrafted textiles, heritage lamps, pure honey, and organic millets supporting rural livelihoods.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Browse Artisan Products
              </button>
            </div>
          ) : (
            <>
              {/* Itemized List */}
              <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-[#F7F7F7] shrink-0">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-[#333333] leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-neutral-400 hover:text-[#EA6A54] p-1 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                        {formatINR(product.price)} each
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-neutral-200 rounded-md">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-[#333333] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-bold text-[#333333] tabular-nums">
                          {formatINR(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Grand Total Summary */}
              <div className="bg-[#F7F7F7] rounded-md p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                    Grand Total
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    100% supports artisan &amp; SHG livelihoods
                  </p>
                </div>
                <span className="font-display text-xl font-bold text-[#333333] tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>

              {/* WhatsApp Checkout Form */}
              <form
                id="whatsapp-checkout-form"
                onSubmit={handleWhatsAppCheckout}
                noValidate
                className="space-y-4"
              >
                <div className="border-t border-neutral-200 pt-5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#333333]">
                    Delivery Details
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    Complete your details below to send your order directly via WhatsApp.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-name"
                    className="block text-xs font-semibold text-[#333333] mb-1.5"
                  >
                    Customer Name <span className="text-[#EA6A54]">*</span>
                  </label>
                  <input
                    id="wa-customer-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="e.g. Priya Sharma"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] placeholder:text-neutral-400 transition-colors ${
                      errors.name ? 'border-[#EA6A54]' : 'border-neutral-300 focus:border-[#49B675]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#D55540]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-phone"
                    className="block text-xs font-semibold text-[#333333] mb-1.5"
                  >
                    Phone Number (WhatsApp) <span className="text-[#EA6A54]">*</span>
                  </label>
                  <input
                    id="wa-customer-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="e.g. 98765 43210"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] placeholder:text-neutral-400 transition-colors tabular-nums ${
                      errors.phone ? 'border-[#EA6A54]' : 'border-neutral-300 focus:border-[#49B675]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#D55540]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-address"
                    className="block text-xs font-semibold text-[#333333] mb-1.5"
                  >
                    Delivery Address &amp; Pin Code <span className="text-[#EA6A54]">*</span>
                  </label>
                  <textarea
                    id="wa-customer-address"
                    rows={3}
                    required
                    value={form.address}
                    onChange={(e) => {
                      setForm({ ...form, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: undefined });
                    }}
                    placeholder="House/Flat No., Street, City, State – 110003"
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#333333] placeholder:text-neutral-400 transition-colors resize-none ${
                      errors.address ? 'border-[#EA6A54]' : 'border-neutral-300 focus:border-[#49B675]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#D55540]">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-notes"
                    className="block text-xs font-semibold text-[#333333] mb-1.5"
                  >
                    Order Notes <span className="font-normal text-neutral-400">(Optional)</span>
                  </label>
                  <input
                    id="wa-customer-notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Gift wrap request or preferred delivery timing"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-neutral-300 bg-white text-[#333333] placeholder:text-neutral-400 focus:border-[#49B675] transition-colors"
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {/* Drawer Sticky Action Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-neutral-200 bg-white">
            <button
              type="submit"
              form="whatsapp-checkout-form"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-md bg-[#49B675] hover:bg-[#3A9C61] text-white font-display text-sm font-bold tracking-wide transition-colors cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Order via WhatsApp ({formatINR(grandTotal)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
