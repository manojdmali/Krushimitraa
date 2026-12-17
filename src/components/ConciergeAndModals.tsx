import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { AgriExpertLead, CategoryFilter, DistrictKey, NavSection, Product } from '../types';
import { CROP_KEYS, DISTRICTS } from '../data/products';
import { HeritagePromiseStrip } from './HeritageSections';
import { KrushimitraaLogo } from './KrushimitraaLogo';
import { LANGUAGES, LanguageCode, useLanguage } from '../i18n/LanguageContext';

export const WHATSAPP_NUMBER = '919823045612';
export const SUPPORT_PHONE_DISPLAY = '+91 98230 45612';

export const LanguageSplashModal: React.FC = () => {
  const { hasChosenLanguage, confirmLanguage, t, lang } = useLanguage();

  if (hasChosenLanguage) return null;

  const choices: Array<{
    code: LanguageCode;
    title: string;
    subtitle: string;
    isDefault?: boolean;
  }> = [
    {
      code: 'mr',
      title: t.languageModal.marathiLabel,
      subtitle: t.languageModal.marathiSub,
      isDefault: true,
    },
    {
      code: 'hi',
      title: t.languageModal.hindiLabel,
      subtitle: t.languageModal.hindiSub,
    },
    {
      code: 'en',
      title: t.languageModal.englishLabel,
      subtitle: t.languageModal.englishSub,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#132E1F]/95 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.languageModal.title}
    >
      <div className="w-full max-w-md bg-[#FAF8F5] rounded-3xl border-2 border-[#E5B769]/60 shadow-2xl overflow-hidden">
        <div className="bg-[#1B3B2B] px-6 py-5 text-center text-[#FAF8F5]">
          <div className="flex justify-center mb-2.5">
            <KrushimitraaLogo size={46} variant="inverted" />
          </div>
          <p className="text-xs font-mono text-[#E5B769] tracking-wide">Krushimitraa.com</p>
          <h1 className="font-serif text-2xl font-bold mt-1">{t.languageModal.title}</h1>
          <p className="text-xs text-[#FAF8F5]/80 mt-1">{t.languageModal.subtitle}</p>
        </div>

        <div className="p-5 sm:p-6 space-y-3">
          {choices.map((item) => {
            const selected = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => confirmLanguage(item.code)}
                className={`w-full min-h-[64px] px-5 py-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 text-left transition-all cursor-pointer active:scale-[0.98] ${
                  item.isDefault || selected
                    ? 'border-[#1B3B2B] bg-white shadow-sm hover:bg-[#F3EFE8]'
                    : 'border-[#E2D9C8] bg-white hover:border-[#1B3B2B]/50 hover:bg-[#F3EFE8]'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      item.isDefault
                        ? 'bg-[#1B3B2B] text-[#E5B769]'
                        : 'bg-[#EFEAE0] text-[#1B3B2B]'
                    }`}
                  >
                    <Languages className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#1E293B]">{item.title}</span>
                      {item.isDefault && (
                        <span className="px-2 py-0.5 rounded bg-[#E5B769]/25 text-[#8A5A12] text-[10px] font-bold">
                          {t.languageModal.recommended}
                        </span>
                      )}
                    </div>
                    <span className="block text-xs text-[#64748B] truncate">{item.subtitle}</span>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface WhatsAppConciergeProps {
  isOpen: boolean;
  contextProduct: Product | null;
  defaultFarmerName?: string;
  defaultPhone?: string;
  onToggle: () => void;
  onClose: () => void;
  onLeadCaptured: (lead: AgriExpertLead) => void;
}

export const WhatsAppConcierge: React.FC<WhatsAppConciergeProps> = ({
  isOpen,
  contextProduct,
  defaultFarmerName = '',
  defaultPhone = '',
  onToggle,
  onClose,
  onLeadCaptured,
}) => {
  const { lang, t, district, getDistrictLabel, getCropLabel, getProductCopy, formatText } =
    useLanguage();

  const [farmerName, setFarmerName] = useState(defaultFarmerName);
  const [phone, setPhone] = useState(defaultPhone);
  const [village, setVillage] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictKey>(district);
  const [selectedCrop, setSelectedCrop] = useState<string>('');
  const [query, setQuery] = useState<string>(t.concierge.defaultPrompt);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<AgriExpertLead | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFormError(null);
    setSubmittedLead(null);
    setSelectedDistrict(district);
    if (defaultFarmerName && !farmerName) setFarmerName(defaultFarmerName);
    if (defaultPhone && !phone) setPhone(defaultPhone);

    if (contextProduct) {
      const loc = getProductCopy(contextProduct);
      const batchNote = contextProduct.labReport?.batchCode
        ? ` (${contextProduct.labReport.batchCode})`
        : '';
      setSelectedCrop(
        contextProduct.crops[0] ? getCropLabel(contextProduct.crops[0]) : ''
      );
      setQuery(`${t.modal.noResultCta}: ${loc.name}${batchNote}`);
    } else {
      setSelectedCrop('');
      setQuery(t.concierge.defaultPrompt);
    }
  }, [isOpen, contextProduct, lang]);

  const quickPrompts = contextProduct
    ? [
        `${getProductCopy(contextProduct).name} — ${t.modal.dosageVisualTitle}`,
        ...t.concierge.quickPrompts.slice(1),
      ]
    : t.concierge.quickPrompts;

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!farmerName.trim() || digits.length < 10) {
      setFormError(t.concierge.leadValidationError);
      return;
    }

    setFormError(null);
    const lead: AgriExpertLead = {
      leadId: `EXP-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      farmerName: farmerName.trim(),
      phone: digits.slice(-10),
      village: village.trim() || getDistrictLabel(selectedDistrict),
      district: getDistrictLabel(selectedDistrict),
      crop: selectedCrop.trim() || '-',
      query: query.trim() || t.concierge.defaultPrompt,
      productId: contextProduct?.id,
      productName: contextProduct ? getProductCopy(contextProduct).name : undefined,
    };

    onLeadCaptured(lead);
    setSubmittedLead(lead);
  };

  const whatsappMessage = submittedLead
    ? `${t.concierge.expertTitle} (#${submittedLead.leadId})\n` +
      `${t.concierge.leadNameLabel}: ${submittedLead.farmerName}\n` +
      `${t.concierge.leadPhoneLabel}: ${submittedLead.phone}\n` +
      `${t.concierge.leadVillageLabel}: ${submittedLead.village}, ${submittedLead.district}\n` +
      (submittedLead.crop !== '-' ? `${t.concierge.leadCropLabel}: ${submittedLead.crop}\n` : '') +
      (submittedLead.productName ? `Product: ${submittedLead.productName}\n` : '') +
      `${submittedLead.query}`
    : query;

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.concierge.expertTitle}
        >
          <div className="absolute inset-0" onClick={onClose} />
          <div className="relative w-full max-w-md max-h-[92vh] bg-white rounded-t-3xl sm:rounded-2xl border border-[#EAE3D5] shadow-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-[#1B3B2B] text-[#FAF8F5] px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <KrushimitraaLogo size={36} variant="inverted" />
                <div className="min-w-0">
                  <p className="text-base font-bold leading-tight truncate">
                    {t.concierge.expertTitle}
                  </p>
                  <p className="text-xs text-[#E5B769] truncate">{t.concierge.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[38px] min-h-[38px] rounded-full text-[#FAF8F5]/85 hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                aria-label="Close Agri Expert dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#FAF8F5] space-y-3.5">
              {/* Direct Helpline Strip */}
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-white border border-[#1B3B2B]/25 hover:bg-[#EFEAE0] text-[#1B3B2B] text-xs font-bold flex items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C88A2E]" />
                  <span>{t.home.trustFreeAdvice}</span>
                </span>
                <span className="font-mono">{SUPPORT_PHONE_DISPLAY}</span>
              </a>

              {submittedLead ? (
                /* Confirmation Alert State */
                <div className="space-y-3.5">
                  <div
                    role="alert"
                    className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#16A34A] text-[#14532D] space-y-2 shadow-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-mono font-bold text-[#15803D]">
                          #{submittedLead.leadId}
                        </p>
                        <h3 className="text-base font-extrabold text-[#14532D]">
                          {t.concierge.confirmAlertTitle}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#166534] mt-1 leading-relaxed">
                          {formatText(t.concierge.confirmAlertBody, {
                            name: submittedLead.farmerName,
                            phone: submittedLead.phone,
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Captured Lead Summary */}
                  <div className="bg-white rounded-xl border border-[#EAE3D5] p-3.5 text-xs space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{t.concierge.leadNameLabel}</span>
                      <span className="font-bold text-[#1E293B]">{submittedLead.farmerName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{t.concierge.leadPhoneLabel}</span>
                      <span className="font-mono font-bold text-[#1B3B2B]">
                        +91 {submittedLead.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{t.concierge.leadVillageLabel}</span>
                      <span className="font-semibold text-[#1E293B] text-right">
                        {submittedLead.village}, {submittedLead.district}
                      </span>
                    </div>
                    {submittedLead.productName && (
                      <div className="flex justify-between gap-2">
                        <span className="text-[#64748B]">{t.concierge.leadProductLabel}</span>
                        <span className="font-semibold text-[#1B3B2B] text-right truncate max-w-[200px]">
                          {submittedLead.productName}
                        </span>
                      </div>
                    )}
                  </div>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.concierge.continueWhatsapp}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full min-h-[44px] rounded-xl border border-[#1B3B2B] bg-white hover:bg-[#EFEAE0] text-[#1B3B2B] text-sm font-bold cursor-pointer"
                  >
                    {t.concierge.doneBtn}
                  </button>
                </div>
              ) : (
                /* Lead Capture Form */
                <form onSubmit={handleSubmitLead} className="space-y-3">
                  <p className="text-xs text-[#475569] leading-relaxed">{t.concierge.expertIntro}</p>

                  {contextProduct && (
                    <div className="p-2.5 rounded-xl bg-white border border-[#EAE3D5] flex items-center gap-2.5">
                      <img
                        src={contextProduct.image}
                        alt={getProductCopy(contextProduct).name}
                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-[#C88A2E]">
                          {t.concierge.leadProductLabel}
                        </p>
                        <p className="text-xs font-bold text-[#1E293B] truncate">
                          {getProductCopy(contextProduct).name}
                        </p>
                      </div>
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#B91C1C]"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        {t.concierge.leadNameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={farmerName}
                        onChange={(e) => setFarmerName(e.target.value)}
                        placeholder={t.profile.namePlaceholder}
                        className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        {t.concierge.leadPhoneLabel} *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        required
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="9823045612"
                        className="w-full min-h-[44px] px-3 rounded-xl bg-white border border-[#D6CEC0] text-sm font-mono tabular-nums focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        {t.concierge.leadDistrictLabel}
                      </label>
                      <select
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value as DistrictKey)}
                        className="w-full min-h-[42px] px-2.5 rounded-xl bg-white border border-[#D6CEC0] text-xs font-semibold focus:outline-none focus:border-[#1B3B2B]"
                      >
                        {DISTRICTS.map((d) => (
                          <option key={d.key} value={d.key}>
                            {getDistrictLabel(d.key)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        {t.concierge.leadVillageLabel}
                      </label>
                      <input
                        type="text"
                        value={village}
                        onChange={(e) => setVillage(e.target.value)}
                        placeholder={t.cart.villagePlaceholder}
                        className="w-full min-h-[42px] px-3 rounded-xl bg-white border border-[#D6CEC0] text-xs focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      {t.concierge.leadCropLabel}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {CROP_KEYS.map((ck) => {
                        const label = getCropLabel(ck);
                        const active = selectedCrop === label;
                        return (
                          <button
                            key={ck}
                            type="button"
                            onClick={() => setSelectedCrop(active ? '' : label)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                                : 'bg-white text-[#334155] border-[#E2D9C8] hover:bg-[#EFEAE0]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1">
                    {quickPrompts.slice(0, 3).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQuery(q)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                          query === q
                            ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                            : 'bg-white text-[#1E293B] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={2}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.concierge.leadQueryPlaceholder}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D6CEC0] text-xs text-[#1E293B] focus:outline-none focus:border-[#1B3B2B]"
                    aria-label="Crop question"
                  />

                  <button
                    type="submit"
                    className="w-full min-h-[50px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-[#E5B769]" />
                    <span>{t.concierge.bookFreeCallBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Floating Help Button */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex h-12 px-4 rounded-full bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] shadow-lg border border-[#FAF8F5]/15 items-center gap-2 text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
          aria-label={t.concierge.fabLabel}
        >
          <MessageCircle className="w-5 h-5 text-[#E5B769]" />
          <span>{t.concierge.fabLabel}</span>
        </button>
      </div>
    </>
  );
};

interface LoginModalProps {
  isOpen: boolean;
  userEmail: string | null;
  wishlistCount: number;
  onClose: () => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  userEmail,
  wishlistCount,
  onClose,
  onSignIn,
  onSignOut,
}) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState(userEmail ?? '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSignIn(email.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.login.signInTitle}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-white rounded-2xl border border-[#E6DFD3] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-2 rounded-lg text-[#64748B] hover:bg-[#F3EFE8] cursor-pointer"
          aria-label="Close sign in dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-4">
          <KrushimitraaLogo size={44} />
        </div>

        {userEmail ? (
          <div className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                {t.login.memberTitle}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">{userEmail}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#64748B]">{t.login.savedWishlist}</span>
                <span className="font-semibold text-[#1E293B] tabular-nums">{wishlistCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">{t.login.memberPerk}</span>
                <span className="font-semibold text-[#1B3B2B] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t.login.earlyAccess}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D6CEC0] text-[#334155] text-sm font-semibold hover:bg-[#FAF8F5] cursor-pointer"
            >
              {t.login.signOut}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                {t.login.signInTitle}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">{t.login.signInDesc}</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1">
                {t.login.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>{t.login.continueBtn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
  onNavigate: (section: NavSection) => void;
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigate,
  onOpenWhatsApp,
}) => {
  const { t, getCategoryLabel } = useLanguage();

  const footerCategories: CategoryFilter[] = [
    'Bio-Pesticides',
    'Organic Fertilizers',
    'Desi Organic Seeds',
    'Traps & Lures',
    'Wild Forest Honey',
    'Whole Spices',
    'Stone Ground',
    'Traditional Oils',
  ];

  return (
    <footer className="relative bg-[#132E1F] text-[#FAF8F5] mt-8 sm:mt-12 pb-[74px] md:pb-0 border-t-2 border-[#D4A44D]/65">
      <svg
        aria-hidden="true"
        className="pointer-events-none block w-full h-2 text-[#E5B769]/40"
        preserveAspectRatio="none"
        viewBox="0 0 400 8"
        fill="currentColor"
      >
        <pattern id="footer-kangura" width="20" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0 H20 V1.5 L10 7.5 L0 1.5 Z" fillOpacity="0.4" />
        </pattern>
        <rect width="400" height="8" fill="url(#footer-kangura)" />
      </svg>

      <div className="hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <HeritagePromiseStrip />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
        <div className="md:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <KrushimitraaLogo size={36} variant="inverted" />
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF8F5] leading-none">
                  {t.brand.name}
                </h3>
                <p className="text-[11px] font-mono text-[#E5B769] mt-0.5">{t.brand.domain}</p>
              </div>
            </div>
            <span className="md:hidden inline-flex items-center gap-1 text-[10px] font-mono text-[#E5B769]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>NPOP & FSSAI</span>
            </span>
          </div>

          <p className="hidden sm:block text-xs sm:text-sm text-[#FAF8F5]/75 leading-relaxed">
            {t.footer.blurb}
          </p>
          <div className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-[#E5B769] pt-1">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>FSSAI Lic. No. 11524036000482</span>
          </div>
        </div>

        <div className="hidden md:block md:col-span-2">
          <h4 className="font-serif text-base font-semibold text-[#E5B769] mb-3">
            {t.footer.collections}
          </h4>
          <ul className="space-y-1.5 text-xs text-[#FAF8F5]/75">
            {footerCategories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    onNavigate('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {getCategoryLabel(cat)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10 md:border-t-0 md:pt-0 md:contents">
          <div className="md:col-span-3">
            <h4 className="font-serif text-sm sm:text-base font-semibold text-[#E5B769] mb-2.5 md:mb-3">
              {t.footer.heritage}
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs text-[#FAF8F5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.nav.shop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('orders')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.nav.orders}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.farmerCovenant}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('purity')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.labReports}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.profile.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#E5B769] transition-colors cursor-pointer text-left"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-serif text-sm sm:text-base font-semibold text-[#E5B769] mb-2.5 md:mb-3">
              {t.footer.concierge}
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF8F5]/80">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="font-mono hover:text-[#E5B769]">
                  {SUPPORT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <span className="truncate">care@krushimitraa.com</span>
              </li>
              <li className="hidden md:flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E5B769] mt-0.5 shrink-0" />
                <span>{t.contact.hubAddress}</span>
              </li>
              <li className="pt-0.5">
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B769] hover:underline cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.footer.whatsappQuickChat}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-[11px] text-[#FAF8F5]/65 text-center sm:text-left">
          <span>{t.footer.copyright}</span>
          <span className="hidden sm:inline">{t.footer.bottomLine}</span>
        </div>
      </div>
    </footer>
  );
};
