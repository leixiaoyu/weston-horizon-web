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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div key={card.title} className="flex flex-col gap-4">
              {/* Teal accent bar */}
              <div className="w-10 h-0.5 bg-brand-teal" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-brand-navy">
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
