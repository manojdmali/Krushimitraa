import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  FlaskConical,
  Leaf,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import { FARMER_EMPOWERMENT_IMAGE, PRODUCTS, STORY_LAB_IMAGE } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmerSuccessStories } from './FarmerSuccessStories';

interface PuritySectionProps {
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onGoToShop: () => void;
}

export const PuritySection: React.FC<PuritySectionProps> = ({
  onInspectProduct,
  onGoToShop,
}) => {
  const { t, getProductCopy } = useLanguage();
  const [batchQuery, setBatchQuery] = useState('');
  const labProducts = PRODUCTS.filter((p): p is Product & { labReport: NonNullable<Product['labReport']> } =>
    Boolean(p.labReport)
  );
  const [selectedProduct, setSelectedProduct] = useState(labProducts[0]);

  const matchingProducts = labProducts.filter((p) => {
    const q = batchQuery.trim().toLowerCase();
    if (!q) return true;
    const loc = getProductCopy(p);
    return (
      p.labReport.batchCode.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      loc.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const selectedLocalized = getProductCopy(selectedProduct);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
            {t.purity.kicker}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] mt-2 text-balance">
            {t.purity.title}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-4">{t.purity.desc}</p>

          <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-[#E6DFD3] tabular-nums">
            <div>
              <span className="block font-serif text-2xl font-bold text-[#1B3B2B]">0.0%</span>
              <span className="text-xs text-[#64748B]">{t.purity.stat1}</span>
            </div>
            <div>
              <span className="block font-serif text-2xl font-bold text-[#1B3B2B]">240+</span>
              <span className="text-xs text-[#64748B]">{t.purity.stat2}</span>
            </div>
            <div>
              <span className="block font-serif text-2xl font-bold text-[#1B3B2B]">100%</span>
              <span className="text-xs text-[#64748B]">{t.purity.stat3}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E6DFD3] bg-[#F3EFE8] min-h-[260px]">
          <img
            src={STORY_LAB_IMAGE}
            alt={t.purity.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Interactive Batch Certificate Explorer */}
      <div className="bg-white rounded-2xl border border-[#E6DFD3] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[#E6DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
              {t.purity.verifyTitle}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">{t.purity.verifyDesc}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={batchQuery}
              onChange={(e) => setBatchQuery(e.target.value)}
              placeholder={t.purity.searchPlaceholder}
              className="w-full min-h-[42px] pl-9 pr-3 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-xs text-[#1E293B] focus:outline-none focus:border-[#1B3B2B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Batch selector list */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E6DFD3] max-h-[400px] overflow-y-auto divide-y divide-[#EFEAE0]">
            {matchingProducts.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#64748B]">{t.purity.noBatch}</div>
            ) : (
              matchingProducts.map((item) => {
                const active = selectedProduct.id === item.id;
                const loc = getProductCopy(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active ? 'bg-[#1B3B2B] text-[#FAF8F5]' : 'hover:bg-[#FAF8F5] text-[#1E293B]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-[11px] font-semibold ${
                          active ? 'text-[#E5B769]' : 'text-[#C88A2E]'
                        }`}
                      >
                        {item.labReport.batchCode}
                      </span>
                      <span className="block text-sm font-medium truncate mt-0.5">{loc.name}</span>
                    </div>
                    <span
                      className={`text-[11px] font-mono shrink-0 ${
                        active ? 'text-[#FAF8F5]/80' : 'text-[#64748B]'
                      }`}
                    >
                      {item.labReport.testedDate}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {/* Active Certificate Dossier */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between bg-[#FAF8F5]/60">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DFD3]">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#1B3B2B]">
                    {t.purity.certificateLabel} · {selectedProduct.labReport.batchCode}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E293B] mt-1">
                    {selectedLocalized.name}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {selectedLocalized.originRegion} · {t.modal.elevation}{' '}
                    {selectedProduct.elevation}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3B2B]">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.purity.passedAll}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">{t.purity.methodLabel}</dt>
                  <dd className="font-semibold text-[#1E293B] mt-1">
                    {selectedProduct.labReport.method}
                  </dd>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">
                    {selectedProduct.labReport.keyMetricLabel}
                  </dt>
                  <dd className="font-mono font-semibold text-[#1B3B2B] mt-1 tabular-nums">
                    {selectedProduct.labReport.keyMetricValue}
                  </dd>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">{t.purity.adulterationLabel}</dt>
                  <dd className="font-semibold text-[#1E293B] mt-1">
                    {selectedProduct.labReport.adulterationResult}
                  </dd>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">{t.purity.labLabel}</dt>
                  <dd className="font-semibold text-[#1E293B] mt-1">
                    {selectedProduct.labReport.labName}
                  </dd>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">{t.purity.heavyMetalsLabel}</dt>
                  <dd className="font-semibold text-[#1E293B] mt-1">
                    {selectedProduct.labReport.heavyMetals}
                  </dd>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-[#E6DFD3]">
                  <dt className="text-xs text-[#64748B]">{t.purity.pesticideLabel}</dt>
                  <dd className="font-semibold text-[#1E293B] mt-1">
                    {selectedProduct.labReport.pesticides}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6DFD3] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInspectProduct(selectedProduct, true)}
                className="min-h-[44px] px-5 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#142D20] transition-colors cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>{t.purity.inspect3D}</span>
              </button>
              <button
                type="button"
                onClick={onGoToShop}
                className="min-h-[44px] px-5 rounded-xl border border-[#1B3B2B] text-[#1B3B2B] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                <span>{t.purity.shopAll}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface StoryAndCultureProps {
  onGoToShop: (category?: CategoryFilter, farmerSegmentOnly?: boolean) => void;
  onGoToPurity: () => void;
  onInspectProduct: (product: Product, startIn3D: boolean) => void;
  onAddToCart: (product: Product) => void;
}

export const StoryAndCultureSection: React.FC<StoryAndCultureProps> = ({
  onGoToShop,
  onGoToPurity,
  onInspectProduct,
  onAddToCart,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
              {t.brand.domain} · {t.brand.tagline}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E293B] mt-2 text-balance">
              {t.story.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-4">
              {t.story.desc}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onGoToShop('All Products')}
                className="min-h-[46px] px-6 rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] transition-colors cursor-pointer"
              >
                {t.story.ctaHarvest}
              </button>
              <button
                type="button"
                onClick={onGoToPurity}
                className="min-h-[46px] px-6 rounded-xl border border-[#1B3B2B] text-[#1B3B2B] text-sm font-semibold hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                {t.story.ctaLab}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E6DFD3] bg-[#F3EFE8] min-h-[260px]">
            <img
              src={FARMER_EMPOWERMENT_IMAGE}
              alt={t.story.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 3 Farmer Empowerment & Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.story.pillars.map((card) => (
            <div key={card.num} className="bg-white rounded-xl border border-[#E6DFD3] p-6">
              <span className="font-mono text-xs font-semibold text-[#C88A2E]">{card.num}</span>
              <h3 className="font-serif text-xl font-semibold text-[#1E293B] mt-2">{card.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed mt-2.5">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Farmer Success Stories also showcased in full on the Story page */}
      <FarmerSuccessStories
        onInspectProduct={onInspectProduct}
        onAddToCart={onAddToCart}
        onShopFarmerInputs={(cat) => onGoToShop(cat ?? 'All Products', true)}
      />
    </div>
  );
};

interface ContactSectionProps {
  onOpenWhatsApp: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenWhatsApp }) => {
  const { t, formatText } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#C88A2E] uppercase">
              {t.contact.kicker}
            </span>
            <h1 className="font-serif text-3xl font-semibold text-[#1E293B] mt-2">
              {t.contact.title}
            </h1>
            <p className="text-sm text-[#475569] leading-relaxed mt-3">{t.contact.desc}</p>
          </div>

          <div className="bg-white rounded-xl border border-[#E6DFD3] p-5 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#1E293B]">{t.contact.hubTitle}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{t.contact.hubAddress}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FlaskConical className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#1E293B]">{t.contact.complianceTitle}</p>
                <p className="text-xs text-[#64748B] font-mono mt-0.5">
                  FSSAI Lic. No. 11524036000482
                </p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="w-full min-h-[44px] rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#142D20] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.chatWhatsapp}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DFD3] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#1E293B]">
                {t.contact.receivedTitle}
              </h2>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                {formatText(t.contact.receivedDesc, { name, email })}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-4 min-h-[42px] px-5 rounded-xl border border-[#1B3B2B] text-[#1B3B2B] text-xs font-semibold cursor-pointer"
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#1E293B]">
                {t.contact.writeUs}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    {t.contact.yourName}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Kulkarni"
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    {t.contact.emailAddress}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan@example.com"
                    className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.contact.topic}
                </label>
                <select
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                >
                  {t.contact.topics.map((topicLabel, idx) => (
                    <option key={idx} value={idx}>
                      {topicLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.contact.message}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#D6CEC0] text-sm focus:outline-none focus:border-[#1B3B2B]"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-xl bg-[#1B3B2B] hover:bg-[#142D20] text-[#FAF8F5] text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.contact.sendMessage}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export const CompactNMRProofBand: React.FC<{ onGoToPurity: () => void }> = ({ onGoToPurity }) => {
  const { t } = useLanguage();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-[#1B3B2B] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5B769] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.purity.bandKicker}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-balance">
            {t.purity.bandTitle}
          </h2>
          <p className="text-sm text-[#FAF8F5]/80 max-w-2xl leading-relaxed">
            {t.purity.bandDesc}
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          <button
            type="button"
            onClick={onGoToPurity}
            className="min-h-[46px] px-6 rounded-xl bg-[#FAF8F5] text-[#1B3B2B] text-sm font-semibold hover:bg-[#EFEAE0] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            <span>{t.purity.bandCta}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export const HeritagePromiseStrip: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#FAF8F5]/90">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#E5B769] shrink-0" />
        <span>{t.footer.promise1}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Leaf className="w-4 h-4 text-[#E5B769] shrink-0" />
        <span>{t.footer.promise2}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <Sprout className="w-4 h-4 text-[#E5B769] shrink-0" />
        <span>{t.footer.promise3}</span>
      </div>
    </div>
  );
};
