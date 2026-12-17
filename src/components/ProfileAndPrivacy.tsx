import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  FlaskConical,
  Globe,
  LogOut,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Store,
  User,
} from 'lucide-react';
import { AgriExpertLead } from '../types';
import { useLanguage, LANGUAGES } from '../i18n/LanguageContext';

export interface MemberProfile {
  name: string;
  contact: string;
  role: 'customer' | 'farmer';
}

interface ProfileSectionProps {
  member: MemberProfile | null;
  wishlistCount: number;
  cartCount: number;
  expertLeads: AgriExpertLead[];
  onSignIn: (profile: MemberProfile) => void;
  onSignOut: () => void;
  onOpenShop: () => void;
  onOpenBag: () => void;
  onOpenPurity: () => void;
  onOpenPrivacy: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  member,
  wishlistCount,
  cartCount,
  expertLeads,
  onSignIn,
  onSignOut,
  onOpenShop,
  onOpenBag,
  onOpenPurity,
  onOpenPrivacy,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [nameInput, setNameInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [roleInput, setRoleInput] = useState<'customer' | 'farmer'>('customer');

  const [updatesEnabled, setUpdatesEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('krushimitraa_updates_pref_v1');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const handleToggleUpdates = () => {
    setUpdatesEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('krushimitraa_updates_pref_v1', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedContact = contactInput.trim();
    if (!cleanedContact) return;
    const derivedName =
      authTab === 'signup' && nameInput.trim()
        ? nameInput.trim()
        : cleanedContact.includes('@')
          ? cleanedContact.split('@')[0]
          : cleanedContact;
    onSignIn({
      name: derivedName,
      contact: cleanedContact,
      role: roleInput,
    });
    setNameInput('');
    setContactInput('');
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Header */}
      <div className="border-b border-[#E6DFD3] pb-5">
        <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
          {t.profile.kicker}
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1">
          {t.profile.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Account / Login & Sign Up Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-2xs">
          {member ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#1B3B2B] text-[#E5B769] font-serif text-xl font-bold flex items-center justify-center shrink-0">
                  {member.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-serif text-xl font-semibold text-[#1E293B] truncate">
                      {member.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B3B2B] bg-[#EFEAE0] px-2 py-0.5 rounded">
                      {member.role === 'farmer' && <Sprout className="w-3 h-3 text-[#C88A2E]" />}
                      <span>
                        {member.role === 'farmer'
                          ? t.profile.roleFarmer
                          : t.profile.roleCustomer}
                      </span>
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] truncate mt-0.5">{member.contact}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3]">
                  <span className="text-[11px] text-[#64748B] block">
                    {t.profile.savedItems}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#1B3B2B] tabular-nums">
                    {wishlistCount}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3]">
                  <span className="text-[11px] text-[#64748B] block">
                    {t.profile.bagItems}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#1B3B2B] tabular-nums">
                    {cartCount}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Store className="w-4 h-4" />
                  <span>{t.profile.goToShop}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="flex-1 min-h-[44px] px-4 rounded-xl border border-[#1B3B2B]/30 bg-[#FAF8F5] hover:bg-[#EFEAE0] text-[#1B3B2B] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.profile.openBag}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onSignOut}
                className="w-full min-h-[42px] rounded-xl border border-[#E6DFD3] text-[#B91C1C] hover:bg-[#FEF2F2] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.profile.signOut}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                  {t.profile.guestTitle}
                </h2>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  {t.profile.guestSubtitle}
                </p>
              </div>

              {/* Login / Sign Up Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6DFD3]">
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#475569] hover:text-[#1B3B2B]'
                  }`}
                >
                  {t.profile.loginTab}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('signup')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    authTab === 'signup'
                      ? 'bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'text-[#475569] hover:text-[#1B3B2B]'
                  }`}
                >
                  {t.profile.signupTab}
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                {authTab === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1">
                        {t.profile.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder={t.profile.namePlaceholder}
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#334155] mb-1.5">
                        {t.profile.accountTypeLabel}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'customer', label: t.profile.roleCustomer },
                            { id: 'farmer', label: t.profile.roleFarmer },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setRoleInput(opt.id)}
                            className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              roleInput === opt.id
                                ? 'bg-[#EFEAE0] border-[#1B3B2B] text-[#1B3B2B]'
                                : 'bg-white border-[#E6DFD3] text-[#475569]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    {t.profile.emailLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder={t.profile.emailPlaceholder}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>
                    {authTab === 'login' ? t.profile.loginBtn : t.profile.signupBtn}
                  </span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Settings & Privacy Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-2xs space-y-5">
          <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
            {t.profile.settingsTitle}
          </h2>

          {/* Language Preference */}
          <div className="pb-4 border-b border-[#EFEAE0] space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Globe className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#1E293B]">{t.profile.languageLabel}</p>
                <p className="text-xs text-[#64748B]">{t.profile.languageDesc}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGES.map((opt) => {
                const active = opt.code === lang;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`min-h-[40px] px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                        : 'bg-[#FAF8F5] text-[#334155] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    {opt.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* WhatsApp & Harvest Alerts Toggle */}
          <div className="pb-4 border-b border-[#EFEAE0] flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <Bell className="w-4 h-4 text-[#C88A2E] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#1E293B]">{t.profile.updatesLabel}</p>
                <p className="text-xs text-[#64748B]">{t.profile.updatesDesc}</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={updatesEnabled}
              onClick={handleToggleUpdates}
              className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
                updatesEnabled ? 'bg-[#1B3B2B]' : 'bg-[#CBD5E1]'
              }`}
              aria-label={t.profile.updatesLabel}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                  updatesEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Lab Reports Shortcut */}
          <button
            type="button"
            onClick={onOpenPurity}
            className="w-full py-2 flex items-center justify-between gap-3 text-left group cursor-pointer"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <FlaskConical className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E293B] group-hover:text-[#1B3B2B]">
                  {t.profile.labReportsLink}
                </p>
                <p className="text-xs text-[#64748B] truncate">{t.profile.labReportsDesc}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Privacy Policy Page Link inside Settings */}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="w-full pt-4 border-t border-[#EFEAE0] flex items-center justify-between gap-3 text-left group cursor-pointer"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E293B] group-hover:text-[#1B3B2B]">
                  {t.profile.privacyLink}
                </p>
                <p className="text-xs text-[#64748B] truncate">{t.profile.privacyDesc}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Captured Free Agri Expert Consultation Leads */}
      {expertLeads.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E6DFD3] p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#C88A2E]" />
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1E293B]">
                {t.profile.expertLeadsTitle}
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] text-xs font-bold tabular-nums">
              {expertLeads.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {expertLeads.map((lead) => (
              <div
                key={lead.leadId}
                className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE3D5] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[#1B3B2B]">#{lead.leadId}</span>
                  <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#166534] text-[10px] font-bold">
                    {t.profile.leadCapturedBadge}
                  </span>
                </div>
                <p className="font-bold text-[#1E293B]">
                  {lead.farmerName} · +91 {lead.phone}
                </p>
                <p className="text-[#475569]">
                  {lead.village}, {lead.district}
                  {lead.crop && lead.crop !== '-' ? ` · ${lead.crop}` : ''}
                </p>
                {lead.productName && (
                  <p className="font-semibold text-[#C88A2E] truncate">{lead.productName}</p>
                )}
                <p className="text-[#64748B] line-clamp-2">{lead.query}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

interface PrivacyPolicySectionProps {
  onBack: () => void;
}

export const PrivacyPolicySection: React.FC<PrivacyPolicySectionProps> = ({ onBack }) => {
  const { t } = useLanguage();

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B3B2B] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.privacy.backToSettings}</span>
      </button>

      <div className="bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-9 space-y-6 shadow-2xs">
        <div className="border-b border-[#EFEAE0] pb-5">
          <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
            {t.privacy.kicker}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1">
            {t.privacy.title}
          </h1>
          <p className="text-xs text-[#64748B] mt-1.5">{t.privacy.updated}</p>
          <p className="text-sm text-[#334155] leading-relaxed mt-3">{t.privacy.intro}</p>
        </div>

        <div className="divide-y divide-[#EFEAE0]">
          {t.privacy.sections.map((sec) => (
            <div key={sec.title} className="py-4 first:pt-0 last:pb-0">
              <h2 className="font-serif text-base sm:text-lg font-semibold text-[#1E293B]">
                {sec.title}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed mt-1.5">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
