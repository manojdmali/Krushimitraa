import React from 'react';
import { RotateCcw, SlidersHorizontal, Star, X } from 'lucide-react';
import { CategoryFilter, CropKey, PriceRangeKey, ProblemKey } from '../types';
import { CROP_KEYS, PROBLEM_KEYS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

export const CATEGORY_OPTIONS: CategoryFilter[] = [
  'All Products',
  'Bio-Pesticides',
  'Organic Fertilizers',
  'Desi Organic Seeds',
  'Traps & Lures',
  'Wild Forest Honey',
  'Whole Spices',
  'Stone Ground',
  'Traditional Oils',
];

export const PRICE_KEYS: PriceRangeKey[] = [
  'all',
  'under-250',
  '250-500',
  '500-1000',
  'over-1000',
];

export const RATING_MINS = [4, 3];

interface FilterSidebarProps {
  selectedCrop: CropKey;
  onSelectCrop: (crop: CropKey) => void;
  selectedProblem: ProblemKey;
  onSelectProblem: (problem: ProblemKey) => void;
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  categoryCounts: Record<CategoryFilter, number>;
  selectedPrice: PriceRangeKey;
  onSelectPrice: (price: PriceRangeKey) => void;
  minRating: number;
  onSelectMinRating: (rating: number) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  totalMatching: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCrop,
  onSelectCrop,
  selectedProblem,
  onSelectProblem,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  selectedPrice,
  onSelectPrice,
  minRating,
  onSelectMinRating,
  onResetFilters,
  hasActiveFilters,
  totalMatching,
  mobileOpen,
  onCloseMobile,
}) => {
  const { t, getCategoryLabel, getCropLabel, getProblemLabel, formatText } = useLanguage();

  const renderFilterSections = (isMobileLayout: boolean) => (
    <div className={isMobileLayout ? 'space-y-6' : 'space-y-6'}>
      {/* 1. Shop by Crop */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="font-serif text-base font-semibold text-[#1E293B]">
            {t.shop.shopByCrop}
          </h3>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.shop.reset}</span>
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(['all', ...CROP_KEYS] as CropKey[]).map((crop) => {
            const active = selectedCrop === crop;
            return (
              <button
                key={crop}
                type="button"
                onClick={() => onSelectCrop(crop)}
                className={`min-h-[42px] px-2.5 py-1.5 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer truncate ${
                  active
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                    : 'bg-white text-[#334155] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                }`}
              >
                {getCropLabel(crop)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#E6DFD3]" />

      {/* 2. Shop by Problem */}
      <div>
        <h3 className="font-serif text-base font-semibold text-[#1E293B] mb-2.5">
          {t.shop.shopByProblem}
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {(['all', ...PROBLEM_KEYS] as ProblemKey[]).map((problem) => {
            const active = selectedProblem === problem;
            return (
              <button
                key={problem}
                type="button"
                onClick={() => onSelectProblem(problem)}
                className={`min-h-[42px] px-2.5 py-1.5 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer truncate ${
                  active
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                    : 'bg-white text-[#334155] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                }`}
              >
                {getProblemLabel(problem)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#E6DFD3]" />

      {/* 3. Shop by Product Category */}
      <div>
        <h3 className="font-serif text-base font-semibold text-[#1E293B] mb-2.5">
          {t.shop.shopByProduct}
        </h3>
        <div
          className={isMobileLayout ? 'grid grid-cols-2 gap-2' : 'space-y-1'}
          role="radiogroup"
          aria-label={t.shop.categoryLabel}
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectCategory(cat)}
                className={`${
                  isMobileLayout
                    ? 'min-h-[44px] px-3 py-2 rounded-xl text-xs border'
                    : 'w-full min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium'
                } flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B] font-semibold'
                    : isMobileLayout
                      ? 'bg-white text-[#334155] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                      : 'text-[#334155] hover:bg-[#EFEAE0]'
                }`}
              >
                <span className="truncate text-left">{getCategoryLabel(cat)}</span>
                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    active ? 'text-[#E5B769]' : 'text-[#64748B]'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#E6DFD3]" />

      {/* Price Range */}
      <div>
        <h3 className="font-serif text-base font-semibold text-[#1E293B] mb-2.5">
          {t.shop.priceRangeLabel}
        </h3>
        <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label={t.shop.priceRangeLabel}>
          {PRICE_KEYS.map((key) => {
            const active = selectedPrice === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectPrice(key)}
                className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium border text-left transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B] font-semibold'
                    : 'bg-white text-[#334155] border-[#E6DFD3] hover:bg-[#EFEAE0]'
                }`}
              >
                {t.shop.priceOptions[key]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#E6DFD3]" />

      {/* Rating */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-base font-semibold text-[#1E293B]">
            {t.shop.customerReviewLabel}
          </h3>
          {minRating > 0 && (
            <button
              type="button"
              onClick={() => onSelectMinRating(0)}
              className="text-xs text-[#64748B] hover:text-[#1E293B] cursor-pointer"
            >
              {t.shop.any}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {RATING_MINS.map((min) => {
            const active = minRating === min;
            return (
              <button
                key={min}
                type="button"
                onClick={() => onSelectMinRating(active ? 0 : min)}
                className={`min-h-[42px] px-2.5 rounded-xl border flex items-center justify-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B3B2B] text-[#FAF8F5] border-[#1B3B2B]'
                    : 'bg-white text-[#334155] border-[#E6DFD3]'
                }`}
              >
                <span className="tabular-nums">{min}</span>
                <Star className="w-3.5 h-3.5 fill-[#C88A2E] text-[#C88A2E]" />
                <span>{t.shop.andUp}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-68 shrink-0" aria-label={t.shop.filterProducts}>
        <div className="sticky top-24 bg-white border border-[#E6DFD3] rounded-xl p-5 shadow-2xs">
          <div className="flex items-center gap-2 pb-4 mb-5 border-b border-[#E6DFD3]">
            <SlidersHorizontal className="w-4 h-4 text-[#1B3B2B]" />
            <span className="text-sm font-semibold text-[#1E293B]">{t.shop.refineHarvest}</span>
          </div>
          {renderFilterSections(false)}
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label={t.shop.filterProducts}
        >
          <div className="absolute inset-0" onClick={onCloseMobile} />
          <div className="relative bg-[#FAF8F5] rounded-t-3xl max-h-[86vh] flex flex-col shadow-2xl">
            <div className="pt-3 pb-2 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-[#D4CCC0]" />
            </div>
            <div className="px-5 pb-3 border-b border-[#E6DFD3] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#1B3B2B]" />
                <h2 className="font-serif text-lg font-semibold text-[#1E293B]">
                  {t.shop.filterProducts}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#475569] hover:bg-[#EFEAE0] cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-5 flex-1">{renderFilterSections(true)}</div>
            <div className="p-4 bg-white border-t border-[#E6DFD3] flex items-center gap-3 pb-safe">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="min-h-[48px] px-4 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#334155] cursor-pointer"
                >
                  {t.shop.clearAll}
                </button>
              )}
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 min-h-[48px] rounded-xl bg-[#1B3B2B] text-[#FAF8F5] text-sm font-semibold hover:bg-[#142D20] transition-colors cursor-pointer"
              >
                {formatText(t.shop.showProductsCount, { count: totalMatching })}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
