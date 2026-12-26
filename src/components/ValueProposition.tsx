import React, { useState } from 'react';
import { Gem, Leaf, Sparkles, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ValueProposition: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [activePillarId, setActivePillarId] = useState<string>('pillar-1');

  const activePillar =
    t.principles.pillars.find((p) => p.id === activePillarId) || t.principles.pillars[0];

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Gem':
        return <Gem className="w-6 h-6" strokeWidth={1.5} />;
      case 'Leaf':
        return <Leaf className="w-6 h-6" strokeWidth={1.5} />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" strokeWidth={1.5} />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />;
      default:
        return <Sparkles className="w-6 h-6" strokeWidth={1.5} />;
    }
  };

  return (
    <section id="safety" className="py-6 sm:py-8 lg:py-10 bg-[#FAF7F1] dark:bg-[#142B4E] border-b border-[#E5DED2] dark:border-[#1E293B] relative transition-colors duration-300 ">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-6 sm:mb-8">
          <div className="flex items-center gap-2 text-[#EAA023] text-xs uppercase tracking-[0.2em] font-bold mb-2">
            <span>{t.principles.badge}</span>
            <span className="w-8 h-[2px] bg-[#EAA023]" />
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold uppercase text-[#18345F] dark:text-white tracking-tight">
            <span>{t.principles.titlePart1} </span>
            <span className="text-[#EAA023]">{t.principles.titlePart2}</span>
          </h2>
          <p className="mt-2.5 font-sans text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {t.principles.subtitle}
          </p>
        </div>

        {/* Value Proposition Split-Block Cards */}
        <div className="v3-safety grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {t.principles.pillars.map((pillar) => {
            const isSelected = activePillar.id === pillar.id;

            return (
              <div
                key={pillar.id}
                onClick={() => setActivePillarId(pillar.id)} role="button" tabIndex={0} aria-pressed={isSelected} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActivePillarId(pillar.id); } }}
                className={`group cursor-pointer rounded-[22px] p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between border relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#142B4E] text-white border-[#EAA023] shadow-xl shadow-[#142B4E]/25'
                    : 'bg-white dark:bg-[#203B64] text-[#142B4E] dark:text-white border-[#E5DED2] dark:border-[#1E293B] hover:border-[#EAA023] dark:hover:border-[#EAA023] shadow-xs'
                }`}
              >
                {/* Top Number & Vector Icon */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-semibold text-2xl tracking-tight text-[#EAA023]">
                      {pillar.number}
                    </span>

                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#050814] text-[#EAA023] border border-[#EAA023]/40'
                          : 'bg-[#FAF7F1] dark:bg-[#142B4E] text-[#142B4E] dark:text-white group-hover:text-[#EAA023]'
                      }`}
                    >
                      {renderIcon(pillar.iconName)}
                    </div>
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className={`text-base sm:text-lg font-bold ${isSelected ? "text-white" : "text-[#18345F] dark:text-white"} transition-colors mb-2 leading-snug uppercase tracking-wide`}>
                    {pillar.title}
                  </h3>

                  <p
                    className={`font-sans text-xs sm:text-sm leading-relaxed mb-4 font-normal ${
                      isSelected ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pillar.shortDesc}
                  </p>
                </div>

                {/* Bottom Highlight Seal */}
                <div
                  className={`pt-3 border-t text-[11px] font-sans flex items-center justify-between ${
                    isSelected
                      ? 'border-[#EAA023]/30 text-[#EAA023]'
                      : 'border-[#E5DED2] dark:border-[#1E293B] text-[#EAA023]'
                  }`}
                >
                  <span className="font-semibold">{pillar.highlight}</span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transform transition-transform ${
                      isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Spotlight for the active pillar */}
        <div className="mt-6 sm:mt-7 bg-white dark:bg-[#203B64] rounded-[22px] p-5 sm:p-7 border border-[#E5DED2] dark:border-[#1E293B] shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 transition-colors">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EAA023] font-bold">
              <span>{t.principles.detailedCommitment}</span>
              <span>·</span>
              <span>{t.principles.pillarLabel} {activePillar.number}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-tight text-[#18345F] dark:text-white">
              {activePillar.title}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
              {activePillar.fullDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto shrink-0">
            <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F1] dark:bg-[#142B4E] border border-[#E5DED2] dark:border-[#1E293B] flex items-center gap-2 text-xs text-[#142B4E] dark:text-white font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#EAA023] shrink-0" />
              <span>{t.principles.labCertified}</span>
            </div>
            <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F1] dark:bg-[#142B4E] border border-[#E5DED2] dark:border-[#1E293B] flex items-center gap-2 text-xs text-[#142B4E] dark:text-white font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#EAA023] shrink-0" />
              <span>{t.principles.directProvenance}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
