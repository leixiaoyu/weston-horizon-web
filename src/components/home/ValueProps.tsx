import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';

export default async function ValueProps() {
  const t = await getTranslations('Home');

  const cards = [
    {
      title: t('valueProps.sourceAccess.title'),
      body: t('valueProps.sourceAccess.body'),
    },
    {
      title: t('valueProps.technicalDepth.title'),
      body: t('valueProps.technicalDepth.body'),
    },
    {
      title: t('valueProps.supplyChain.title'),
      body: t('valueProps.supplyChain.body'),
    },
  ];

  return (
    <section className="py-24 bg-white">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-12">
          {t('valueProps.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {cards.map((card, i) => (
            <div key={card.title} className="flex flex-col gap-4">
              {/* Numbered badge + connecting rule */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-mono font-bold text-brand-teal tabular-nums leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 h-px bg-brand-gray" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-brand-navy mt-2">
                {card.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
