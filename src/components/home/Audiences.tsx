import {getTranslations} from 'next-intl/server';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default async function Audiences() {
  const t = await getTranslations('Home');

  const cards = [
    {
      title: t('audiences.compounders.title'),
      body: t('audiences.compounders.body'),
      cta: t('audiences.compounders.cta'),
      href: '/contact',
    },
    {
      title: t('audiences.oems.title'),
      body: t('audiences.oems.body'),
      cta: t('audiences.oems.cta'),
      href: '/contact',
    },
    {
      title: t('audiences.distributors.title'),
      body: t('audiences.distributors.body'),
      cta: t('audiences.distributors.cta'),
      href: '/contact',
    },
  ];

  return (
    <section className="py-24 bg-brand-gray">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest text-brand-slate mb-12">
          {t('audiences.intro')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-lg p-8 flex flex-col gap-4"
            >
              <h3 className="text-lg font-semibold text-brand-navy">
                {card.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed flex-1">
                {card.body}
              </p>
              <Button href={card.href} variant="ghost">
                {card.cta} →
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
